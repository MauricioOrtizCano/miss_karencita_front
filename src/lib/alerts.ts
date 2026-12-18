import Swal from "sweetalert2";
import { TypesAlert } from "@/types/lead";

export const showAlert = (title: string, text: string, typeAlert: TypesAlert) => {
    Swal.fire({
        title,
        text,
        icon: typeAlert,
        confirmButtonText: "Aceptar",
        buttonsStyling: false,
        customClass: {
            actions: "!w-full",
            confirmButton: "w-24 flex items-center justify-center gap-2 bg-gradient-to-r from-[#D85A30] to-[#D4537E] text-white py-3 rounded-2xl font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
        }
    })
}
