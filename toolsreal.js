import axios from "axios";
import { DynamicTool } from "@langchain/core/tools";

export const getStaffCountTool = new DynamicTool({
  name: "get_staff_count",
  description: "Fetch total staff under the current user",
  func: async (userId) => {
    const res = await axios.get(`http://localhost:8000/api/staff/count/${userId}`);
    return `You have ${res.data.count} staff under you.`;
  }
});

export const getRecentInvoicesTool = new DynamicTool({
  name: "get_recent_invoices",
  description: "Get list of recent invoices paid by the user",
  func: async (userId) => {
    const res = await axios.get(`http://localhost:8000/api/invoices/recent/${userId}`);
    return `Here are your recent invoices: ${res.data.join(", ")}`;
  }
});

export const profileHelpTool = new DynamicTool({
  name: "profile_help",
  description: "Help user change their profile picture",
  func: async () => {
    return `To change your profile picture:
        1️⃣ Go to your profile settings page.
        2️⃣ Click on your avatar or image.
        3️⃣ Choose “Upload new picture”.
        4️⃣ Save changes.`;
    }
});
