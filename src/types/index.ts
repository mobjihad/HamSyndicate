export const role = ["user", "admin", "ham"];

export type Role =typeof role[number]; 

export type User = {
id: number; 
 name: string; 
 phone: string;
 email: string;
 password: string;
 age: number; 
is_active : boolean ;
role: Role; 
created_at: Date ; 
updated_at: Date;

}

export type Ruser = Omit<User, "id"|"password"|"is_active"| "created_at"|"updated_at">

export type Hams = {
    id: number; 
    callsing: string; 
    lyear: string; 
}