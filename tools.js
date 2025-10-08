import { DynamicTool } from "@langchain/core/tools";

// 🧩 Tool 1 — Get total staff count under user
export const getStaffCountTool = new DynamicTool({
  name: "get_staff_count",
  description: "Fetch total staff under the current user",
  func: async (userId) => {
    // Dummy data simulation
    const dummyData = {
      1: 8,
      2: 15,
      3: 4,
    };
    const count = dummyData[userId] || 5; // Default 5 if not found
    return `You have ${count} staff under you.`;
  },
});


// 🧾 Tool 2 — Get recent invoices paid by user
export const getRecentInvoicesTool = new DynamicTool({
  name: "get_recent_invoices",
  description: "Get list of recent invoices paid by the user",
  func: async (userId) => {
    // Dummy data simulation
    const dummyInvoices = {
      1: ["Invoice #1001 - $250", "Invoice #1002 - $180"],
      2: ["Invoice #2001 - $320", "Invoice #2002 - $150", "Invoice #2003 - $99"],
      3: ["Invoice #3001 - $210"],
    };
    const invoices = dummyInvoices[userId] || ["Invoice #999 - $150"];
    return `Here are your recent invoices: ${invoices.join(", ")}.`;
  },
});


// 🧍 Tool 3 — Help user change their profile picture
export const profileHelpTool = new DynamicTool({
  name: "profile_help",
  description: "Help user change their profile picture",
  func: async () => {
    return `To change your profile picture:
        1️⃣ Go to your [Profile Settings](https://yourapp.com/profile/settings) page.  
        2️⃣ Click on your current profile image or avatar.  
        3️⃣ Choose “Upload new picture”.  
        4️⃣ Select your image file and click Save ✅`;
    },
});
