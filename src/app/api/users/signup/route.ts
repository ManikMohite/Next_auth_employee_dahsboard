import { connect } from "@/dbConfig/dbConfig";
import User from "@/models/userModel";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { sendMail } from "@/helpers/mailer";

export async function POST(request: NextRequest) {
  await connect();

  try {
    const { username, email, password } = await request.json();

    // ----------- Input Validation -----------
    if (!username || !email || !password) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters long." },
        { status: 400 }
      );
    }

    const normalizedEmail = email.toLowerCase().trim();
    const normalizedUsername = username.trim();

    // ----------- Check Existing User -----------
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return NextResponse.json(
        { error: "An account with this email already exists." },
        { status: 409 }
      );
    }

    // ----------- Hash Password -----------
    const hashedPassword = await bcrypt.hash(password, 10);

    // ----------- Create User -----------
    const newUser = new User({
      username: normalizedUsername,
      email: normalizedEmail,
      password: hashedPassword,
    });

    const savedUser = await newUser.save();

    // ----------- Send Verification Email (non-blocking) -----------
    sendMail({ email: normalizedEmail, emailType: "VERIFY", userId: savedUser._id })
      .catch((mailErr) => console.error("Verification email failed:", mailErr));

    // ----------- Response -----------
    return NextResponse.json(
      {
        success: true,
        message: "Account created successfully! Please verify your email.",
      },
      { status: 201 }
    );

  } catch (error: any) {
    console.error("Signup Error:", error);
    return NextResponse.json(
      { error: "Something went wrong during signup. Try again later." },
      { status: 500 }
    );
  }
}
