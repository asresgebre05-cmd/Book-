import 'dotenv/config';
import { PrismaClient, Role } from '@prisma/client';
import argon2 from 'argon2';
const db = new PrismaClient();
async function main(){
 const cats = [
  {nameEn:'Clinics & Hospitals',nameAm:'ክሊኒኮች እና ሆስፒታሎች',iconKey:'hospital'},
  {nameEn:'Dental Clinics',nameAm:'የጥርስ ክሊኒኮች',iconKey:'smile'},
  {nameEn:'Salons & Beauty',nameAm:'የውበት ሳሎኖች',iconKey:'scissors'},
  {nameEn:'Vehicle Services',nameAm:'የተሽከርካሪ አገልግሎቶች',iconKey:'car'},
  {nameEn:'Photography',nameAm:'ፎቶግራፊ',iconKey:'camera'},
  {nameEn:'Consulting',nameAm:'ምክክር',iconKey:'briefcase'}];
 for(let i=0;i<cats.length;i++){const id='00000000-0000-4000-8000-'+String(i+1).padStart(12,'0');await db.category.upsert({where:{id},update:cats[i],create:{id,...cats[i]}});}
 const email=process.env.ADMIN_EMAIL?.trim().toLowerCase(); const password=process.env.ADMIN_PASSWORD;
 if(!email || !password || password.length<16) throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD (minimum 16 characters) before running the seed.');
 const passwordHash=await argon2.hash(password);
 await db.user.upsert({where:{email},update:{passwordHash,status:'ACTIVE'},create:{email,name:process.env.ADMIN_NAME||'BookNow Administrator',passwordHash,roles:{create:{role:Role.ADMIN}}}});
 console.log('Seed completed. Admin account configured from environment variables.');
}
main().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>db.$disconnect());
