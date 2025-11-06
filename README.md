<img width="1920" height="1080" alt="Screenshot from 2025-11-06 00-35-14" src="https://github.com/user-attachments/assets/cabd3d4c-9561-4b7e-853b-beddfab3402c" />
<img width="1920" height="1080" alt="Screenshot from 2025-11-06 00-36-18" src="https://github.com/user-attachments/assets/0e26c851-bd97-41db-b698-d413e440c8fd" />
<img width="1920" height="1080" alt="Screenshot from 2025-11-06 00-36-45" src="https://github.com/user-attachments/assets/5c265fdf-e1d9-4b75-bfc8-66965c725454" />
<img width="1920" height="1080" alt="Screenshot from 2025-11-06 00-41-46" src="https://github.com/user-attachments/assets/30ce8a3e-3e87-41ed-84ab-461e66e19bcd" />

Sure! Here is a **clean, professional, modern** `README.md` that fits your project perfectly (Next.js + MongoDB + Auth + Reset Password).
You can **copy–paste** directly into `README.md`.

---

# 🔐 Next.js Authentication System

A full authentication system built with **Next.js (App Router)**, **MongoDB**, **JWT**, and **Tailwind CSS** that includes:

* ✅ User Registration
* ✅ User Login
* ✅ Protected Routes
* ✅ Logout
* ✅ Forgot Password (Email Token)
* ✅ Reset Password

---

## 🚀 Tech Stack

| Technology                   | Purpose                       |
| ---------------------------- | ----------------------------- |
| **Next.js 13+ (App Router)** | Frontend + Backend Routes     |
| **MongoDB + Mongoose**       | Database                      |
| **JWT**                      | Authentication Tokens         |
| **Bcrypt**                   | Password Encryption           |
| **Nodemailer**               | Sending Reset Password Emails |
| **Tailwind CSS**             | UI Styling                    |

---

## 📦 Installation

Clone the project:

```bash
git clone <your-repo-url>
cd <project-folder>
```

Install dependencies:

```bash
npm install
```

---

## 🔧 Environment Variables

Create a `.env.local` file and add:

```env
MONGODB_URI=your_mongodb_connection_string
DOMAIN=http://localhost:3000

MAIL_USER=your_gmail_address@gmail.com
MAIL_PASS=your_gmail_app_password
```

> **MAIL_PASS must be a Gmail App Password**, not your actual Gmail login.

Generate Gmail App Password:
[https://myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)

---

## 🗂 Folder Structure

```
app
 ├ api
 │  └ users
 │     ├ register
 │     ├ login
 │     ├ forgotpassword
 │     └ resetpassword
 ├ register
 ├ login
 ├ forgotpassword
 └ resetpassword
models
 └ userModel.ts
dbConfig
 └ dbConfig.ts
```

---

## 🔄 Password Reset Flow

1. User enters email on **Forgot Password Page**
2. Server generates **token** and sends reset link via **email**
3. User opens `/resetpassword?token=XYZ`
4. User submits new password
5. Token is verified & password is updated ✅

---

## 🏃 Run the Project

```bash
npm run dev
```

App will run at:
[http://localhost:3000](http://localhost:3000)

---

## 🧪 Testing the Reset Password Feature

1. Go to `/forgotpassword`
2. Enter your email
3. Check mail → click the link
4. Reset password page opens
5. Enter new password → Done ✅

---

## 🏁 Result Screenshots (Optional)

*Add screenshots here for UI preview*

---

## 🙌 Contributing

Contributions are welcome!
Fork the repository → Create a branch → Submit PR.

---

## ⭐ Support

If this helped you, **star the repo** 🌟 and share!

---

Would you like me to also:

✅ Generate **project logo**
✅ Create **GitHub description**
✅ Write **commit instructions**
✅ Add example screenshots UI

Just say: **"Yes, add enhancements"** 😄
