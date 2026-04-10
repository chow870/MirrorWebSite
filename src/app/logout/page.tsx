import axios from "axios";
import { useRouter } from "next/navigation";


export function LogoutPage() {
    const router = useRouter();
    async function handleLogout() {
        try {
            const response = await axios.post("/api/logout");
            console.log(response);
            // Handle the response as needed, e.g., show a success message or redirect
            router.push("/login"); // Redirect to the login page after logout
        }
        catch (error) {
            console.error("Error occurred during logout:", error);
        }
    }
    return (
       <button 
       className="p-3 bg-blue-400  focus:ring-blue-300 focus:outline-none rounded-md text-white mt-4"
         onClick={() => {
             // Perform logout logic here
             handleLogout();
         }}
       >Logout</button>
    );
}