import {Client , Storage , ID , TablesDB , Query} from "appwrite"
import Share from "../share"


class Service {
    client = new Client()
    tabledb
    buckit

    constructor(){
        this.client
         .setEndpoint(Share.appwritendpoint)
         .setProject(Share.appwriteporjectid);

         this.tabledb = new TablesDB(this.client);
         this.buckit = new Storage(this.client)
    }

async createtask({slug , title, description , likes, imageid, userid, status , visibility, date}){
    try {
        return await this.tabledb.createRow({
        databaseId : Share.appwritedatabase,
        tableId : Share.appwritcollection,
        rowId : slug, 
        data : {
            title : title , 
            description : description,
            likes : likes,
            imageid: imageid,
            userid : userid,
            status : status,
            visibility : visibility,
            date : date
        }
    })
    } catch (error) {
        console.log("creattask error", error.message)
    }
    
}


async updatetask(slug ,{ title, description, imageid,  status,  visibility }){
try {
    
    return await this.tabledb.updateRow({
         databaseId : Share.appwritedatabase,
      tableId : Share.appwritcollection,
      rowId : slug, 
      data : {
         title : title , 
         description : description,
         status : status,
         imageee : imageid,
         visibility : visibility

      }

    })

} catch (error) {
     console.log("updatetask error", error.message)
}

     
    }


async deletetask(slug){
try {
     return await this.tabledb.deleteRow({
         databaseId : Share.appwritedatabase,
      tableId : Share.appwritcollection,
      rowId : slug


    })
} catch (error) {
     console.log("delete error", error.message)
}
   
}

async gettask(slug){

    try {
         return await this.tabledb.getRow({
 databaseId : Share.appwritedatabase,
    tableId : Share.appwritcollection,
    rowId : slug
    })
   
    } catch (error) {
         console.log("updatetask error", error.message)
    }
   
}


async getall(){

    try {
         return await this.tabledb.listRows({
         databaseId : Share.appwritedatabase,
    tableId : Share.appwritcollection,
    queries : [
        Query.equal("status" , "complete")
    ]
    }) 
    } catch (error) {
        console.log("updatetask error", error.message)
    
    }
  
}


async uploadfile(file){

    try {
          return await this.buckit.createFile({
        bucketId : Share.appwritebucket,
        fileId : ID.unique(),
        file : file
        
    })

    } catch (error) {
         console.log("upload file error", error.message)
    }
  
}


async deletefile(id){
    try {
         return await this.buckit.deleteFile({
        bucketId : Share.appwritebucket,
        fileId : id
    })
    } catch (error) {
         console.log("delete file error", error.message)
    }
   
}

async privies(id){
    try {
          return  this.buckit.getFileView({
        bucketId : Share.appwritebucket,
        fileId : id
    })
    } catch (error) {
         console.log("prewies file error", error.message)
    }
  
}
}


const service = new Service()
export default service

