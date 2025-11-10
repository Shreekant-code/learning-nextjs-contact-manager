import db_connect from "@/app/lib/db_connect";
import Info from "@/app/models/infoschema";
import { NextResponse } from "next/server";

export async function GET(request,{params}){ 
try {
    await db_connect()

    const {id}= await params;
    console.log("Requested ID:", id);

    const contact=await Info.findById(id);
    console.log("Fetched Contact:", contact);
    return NextResponse.json({contact: contact}, {status: 200});
    
} catch (error) {
    console.error("Error fetching contact by ID:", error);
    return NextResponse.json("Internal Server Error", {status: 500});    
    
}

}

export async function DELETE(request,{params}){
    try {
        const {id}= await params;
        console.log("Requested ID for deletion:", id);      
        const deletedContact=await Info.findByIdAndDelete(id);                  
        console.log("Deleted Contact:", deletedContact);
        return NextResponse.json({message: "Contact deleted successfully"}, {status: 200}); 
    } catch (error) {
        console.error("Error deleting contact by ID:", error);
        return NextResponse.json("Internal Server Error", {status: 500}); 
    }
}


export async function PATCH(req, { params }) {
  try {
    await db_connect()
   
    const { id } =await params;
    console.log("PATCH request for ID:", id);

   
    if (!id) {
      return NextResponse.json({ error: "ID not provided" }, { status: 404 });
    }

   


    // Get JSON data sent in request body
    const data = await req.json();

    
    const updatedData = await Info.findByIdAndUpdate(id, data, { new: true });

   
    if (!updatedData) {
      return NextResponse.json({ error: "No document found with this ID" }, { status: 404 });
    }

   
    return NextResponse.json(updatedData, { status: 200 });

  } catch (error) {
    console.error("PATCH error:", error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}





            
    