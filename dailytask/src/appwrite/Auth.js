import { Client , Account , ID } from "appwrite";
import Share from "../share";



class Authentication {
    client = new Client()
    account;

    constructor(){
    this.client
    .setEndpoint(Share.appwritendpoint)
    .setProject(Share.appwriteporjectid);

    this.account = new Account(this.client);
}

async createaccount({email , password ,name}) {

    try {
       const user = await this.account.create({
    userId: ID.unique(), 
    email: email ,
    password: password,
    name: name

}); 

if(user){
    return this.login({password , email})
}else{
    return user
}
       
    } catch (error) {
        console.log("error in createaccount", error)
    }
   
}

async login({password , email}){
    try {
         return  await this.account.createEmailPasswordSession({
    email: email, 
    password: password
});
    } catch (error) {
       console.log("error in login", error) 
    }
   
}

async getaccount(){
    try {
        return await this.account.get()
    } catch (error) {
     console.log('error in getacoount', error)   
    }
    
}

async deleteaccount(){
    try {
         return await this.account.deleteSession()
    } catch (error) {
        console.log("error in delete account")
    }
   
}



    }

const authentication = new Authentication();
export default authentication;


