import Info from "@/app/models/infoschema";
import { NextResponse } from "next/server";
import db_connect from "@/app/lib/db_connect";

export async function GET(){
    try {


        await db_connect()
        const allContacts=await Info.find({});
        console.log("All Contacts:", allContacts);
        return NextResponse.json({contacts: allContacts}, {status: 200});

        
    } catch (error) {

        console.error("Error fetching contacts:", error);
        return NextResponse.json("Internal Server Error", {status: 500});
        
    }
}

export async function POST(request) {
  try {
    await db_connect();

    const body = await request.json();
    console.log("requested data", body);

    // ✅ FIX: extract correctly
    const { name, email, contact, fees } = body.data;

    // ✅ Validation
    if (!name || !email || !contact || !fees) {
      return NextResponse.json("All fields are required", { status: 422 });
    }

    const newContact = { name, email, contact, fees };

    const createData = await Info.create(newContact);
    console.log("Created Data:", createData);

    return NextResponse.json(
      { message: "Contact created successfully", contact: createData },
      { status: 201 }
    );

  } catch (error) {
    console.error("Error creating contact:", error);
    return NextResponse.json("Internal Server Error", { status: 500 });
  }
}
