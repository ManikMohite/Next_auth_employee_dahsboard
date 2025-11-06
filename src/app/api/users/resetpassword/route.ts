// import { connect } from "@/dbConfig/dbConfig";
// import { NextRequest, NextResponse } from "next/server";
// import User from "@/models/userModel";
// import bcrypt from "bcryptjs";

// connect();

// export async function POST(req: NextRequest) {
//   try {
//     const { token, newPassword } = await req.json();  // ✅ expect newPassword
//     const currentTime = new Date();

//     // ✅ Correct field name
//     const user = await User.findOne({
//       forgotpasswordToken: token,
//       forgotpasswordTokenExpiry: { $gt: currentTime },
//     });

//     if (!user) {
//       return NextResponse.json(
//         { error: "Invalid or expired reset link" },
//         { status: 400 }
//       );
//     }

//     // ✅ Hash the new password
//     const hashedPassword = await bcrypt.hash(newPassword, 10);

//     // ✅ Update password & remove token
//     user.password = hashedPassword;
//     user.forgotpasswordToken = undefined;
//     user.forgotpasswordTokenExpiry = undefined;
//     await user.save();

//     return NextResponse.json({
//       message: "Password reset successfully ✅",
//       success: true,
//     });
//   } catch (error: any) {
//     return NextResponse.json({ error: error.message }, { status: 500 });
//   }
// }
import { connect } from "@/dbConfig/dbConfig";
import User from "@/models/userModel";
import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import crypto from "crypto";

connect();

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    const user = await User.findOne({ email });
    if (!user) {
      return NextResponse.json({ error: "User does not exist" }, { status: 400 });
    }

    // Create a token
    const token = crypto.randomBytes(32).toString("hex");

    user.forgotpasswordToken = token;
    user.forgotpasswordTokenExpiry = Date.now() + 10 * 60 * 1000; // 10 min
    await user.save();

    // URL the user clicks
    const resetURL = `${process.env.NEXT_PUBLIC_DOMAIN}/reset-password?token=${token}`;

    // Send Email
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.MAIL_USER,
      to: email,
      subject: "Reset Your Password",
      html: `
        <p>Click below link to reset your password</p>
        <a href="${resetURL}" style="color:blue;">Reset Password</a>
      `,
    });

    return NextResponse.json({ message: "Reset link sent to email ✅", success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
