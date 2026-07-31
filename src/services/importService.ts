import { collection, addDoc, getDocs, query, where, updateDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { z } from 'zod';

const EmployeeRowSchema = z.object({
  'Employee Number': z.union([z.string(), z.number()]).transform(String),
  'Name': z.string(),
  'Nationality': z.string().optional(),
  'Gender': z.string().optional(),
  'Job Title': z.string().optional(),
  'Department': z.string().optional(),
  'Email': z.string().email().optional().or(z.literal('')),
  'Mobile': z.union([z.string(), z.number()]).optional().transform(String),
  'Hire Date': z.any().optional(),
  'Status': z.string().optional().default('Active')
});

export const ImportService = {
  processImport: async (workbookData: Record<string, any[]>) => {
    console.log("Starting ETL process via Firebase...");
    let processedRecords = 0;
    const errors: string[] = [];

    try {
      // Check all sheets for employee data
      for (const sheetName of Object.keys(workbookData)) {
        const rows = workbookData[sheetName];
        if (!Array.isArray(rows)) continue;
        
        for (const row of rows) {
          // Check if this row looks like an employee
          if (row['Employee Number'] && row['Name']) {
            const parsed = EmployeeRowSchema.safeParse(row);
            if (!parsed.success) {
              errors.push(`Invalid employee row (${row['Name'] || 'Unknown'}): ${parsed.error.message}`);
              continue;
            }
            
            try {
              const empData = parsed.data;
              const q = query(collection(db, 'employees'), where('employeeNumber', '==', empData['Employee Number']));
              const snapshot = await getDocs(q);
              
              const employeeDoc = {
                employeeNumber: empData['Employee Number'],
                name: empData['Name'],
                nationality: empData['Nationality'] || 'Unknown',
                gender: empData['Gender'] || 'Unknown',
                jobTitle: empData['Job Title'] || 'Staff',
                departmentName: empData['Department'] || 'General',
                email: empData['Email'] || '',
                mobile: empData['Mobile'] || '',
                status: empData['Status']
              };

              if (snapshot.empty) {
                await addDoc(collection(db, 'employees'), employeeDoc);
              } else {
                await updateDoc(snapshot.docs[0].ref, employeeDoc);
              }
              processedRecords++;
            } catch (e: any) {
              errors.push(`Error processing employee ${row['Name']}: ${e.message}`);
            }
          }
        }
      }
      
      // We can add department logic here too, but employees is the main one

      return { success: true, processedRecords, errors };
    } catch (error: any) {
      console.error("ETL Import failed:", error);
      throw error;
    }
  }
};
