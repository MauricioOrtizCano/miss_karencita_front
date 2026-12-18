"use client";

import React from "react";
import { useState } from "react";
import { createLead } from "@/lib/api";
import { LeadPayload, Child } from "@/types/lead";
import { ChildForm } from "../ChildForm/ChildForm";
import Swal from "sweetalert2";

export const LeadForm = () => {
    const [leadData, setLeadData] = useState<LeadPayload>({
        caregiverName: "",
        caregiverWhatsapp: "",
        caregiverEmail: "",
        caregiverDataAuthorization: false,
        children: [
            {
                name: "",
                ageRange: "6-8",
                gender: "",
                message: "",
            },
        ],
    });

    const regexPhone = /^\+?[1-9]\d{6,14}$/
    const regexMail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

    const handlerChangeInput = (field: string, value: string) => {
        setLeadData((prev) => {
            return {
                ...prev,
                [field]: value,
            };
        });
    };

    const handlerChildInput = (
        position: number,
        field: string,
        value: string,
    ) => {
        setLeadData((prev) => {
            return {
                ...prev,
                children: prev.children.map((child, i) =>
                    i === position
                        ? {
                            ...child,
                            [field]: value,
                        }
                        : child,
                ),
            };
        });
    };

    const handlerCheckBox = (value: boolean) => {
        setLeadData((prev) => {
            return {
                ...prev,
                caregiverDataAuthorization: value,
            };
        });
    };

    const handlerAdd = () => {
        setLeadData((prev) => {
            const newChild: Child = {
                name: "",
                ageRange: "6-8",
                gender: "",
                message: "",
            };
            return {
                ...prev,
                children: [...prev.children, newChild],
            };
        });
    };

    const handlerRemove = (position: number) => {
        if (leadData.children.length === 1) {
            Swal.fire({
                title: "Acción inválida",
                text: "No es posible eliminar el último hijo",
                icon: "warning",
                confirmButtonText: "Aceptar",
                buttonsStyling: false,
                customClass: {
                    actions: "!w-full",
                    confirmButton: "w-24 flex items-center justify-center gap-2 bg-gradient-to-r from-[#D85A30] to-[#D4537E] text-white py-3 rounded-2xl font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                }
            });
            return;
        }

        setLeadData((prev) => ({
            ...prev,
            children: prev.children.filter((child, i) => i !== position),
        }));
    };

    const validateForm = () => {
        if(leadData.caregiverName.trim() === "") {
            Swal.fire({
                title: "Acción inválida",
                text: "No es posible enviar el formulario sin suministrar el nombre del cuidador",
                icon: "warning",
                confirmButtonText: "Aceptar",
                buttonsStyling: false,
                customClass: {
                    actions: "!w-full",
                    confirmButton: "w-24 flex items-center justify-center gap-2 bg-gradient-to-r from-[#D85A30] to-[#D4537E] text-white py-3 rounded-2xl font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                }
            })
            return false
        } else if (!regexPhone.test(leadData.caregiverWhatsapp)) {
            Swal.fire({
                title: "Acción inválida",
                text: "No es posible enviar el formulario sin suministrar un número de WhatsApp válido",
                icon: "warning",
                confirmButtonText: "Aceptar",
                buttonsStyling: false,
                customClass: {
                    actions: "!w-full",
                    confirmButton: "w-24 flex items-center justify-center gap-2 bg-gradient-to-r from-[#D85A30] to-[#D4537E] text-white py-3 rounded-2xl font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                }
            })
            return false
        } else if (leadData.caregiverEmail && !regexMail.test(leadData.caregiverEmail)) {
            Swal.fire({
                title: "Acción inválida",
                text: "Si ingresas un correo, debe tener un formato válido",
                icon: "warning",
                confirmButtonText: "Aceptar",
                buttonsStyling: false,
                customClass: {
                    actions: "!w-full",
                    confirmButton: "w-24 flex items-center justify-center gap-2 bg-gradient-to-r from-[#D85A30] to-[#D4537E] text-white py-3 rounded-2xl font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                }
            })
            return false
        } else if(leadData.caregiverDataAuthorization === false) {
            Swal.fire({
                title: "Acción inválida",
                text: "No es posible enviar el formulario sin autorizar el tratamiento de datos personales",
                icon: "warning",
                confirmButtonText: "Aceptar",
                buttonsStyling: false,
                customClass: {
                    actions: "!w-full",
                    confirmButton: "w-24 flex items-center justify-center gap-2 bg-gradient-to-r from-[#D85A30] to-[#D4537E] text-white py-3 rounded-2xl font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                }
            })
            return false
        } else {
            return true
        }
    }

    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if(!validateForm()) return

        try {
            const formatChildren: Child[] = leadData.children.filter((child) => typeof child.name === "string" && child.name.trim().length > 0)

            const formatCaregiver: LeadPayload = {
                caregiverName: leadData.caregiverName,
                caregiverWhatsapp: leadData.caregiverWhatsapp,
                caregiverEmail: leadData.caregiverEmail,
                caregiverDataAuthorization: leadData.caregiverDataAuthorization,
                children: formatChildren
            }

            const response = await createLead(formatCaregiver);

            if (!response.success) {
                Swal.fire({
                    title: "Ha ocurrido un error",
                    text: "No se pudo guardar la información. Por favor inténtalo de nuevo",
                    icon: "error",
                    confirmButtonText: "Aceptar",
                    buttonsStyling: false,
                    customClass: {
                        actions: "!w-full",
                        confirmButton: "w-24 flex items-center justify-center gap-2 bg-gradient-to-r from-[#D85A30] to-[#D4537E] text-white py-3 rounded-2xl font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                    }
                });
                return;
            }

            setLeadData({
                caregiverName: "",
                caregiverWhatsapp: "",
                caregiverEmail: "",
                caregiverDataAuthorization: false,
                children: [
                    {
                        name: "",
                        ageRange: "6-8",
                        gender: "",
                        message: "",
                    },
                ],
            });

            Swal.fire({
                title: "Registro exitoso",
                text: "Información guardada correctamente",
                icon: "success",
                confirmButtonText: "Aceptar",
                buttonsStyling: false,
                customClass: {
                    actions: "!w-full",
                    confirmButton: "w-24 flex items-center justify-center gap-2 bg-gradient-to-r from-[#D85A30] to-[#D4537E] text-white py-3 rounded-2xl font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                }
            });
        } catch (error) {
            console.error(error);
            Swal.fire({
                title: "Ha ocurrido un error",
                text: "No pudimos conectar con el servidor, revisa tu conexión e intenta de nuevo",
                icon: "error",
                confirmButtonText: "Aceptar",
                buttonsStyling: false,
                customClass: {
                    actions: "!w-full",
                    confirmButton: "w-24 flex items-center justify-center gap-2 bg-gradient-to-r from-[#D85A30] to-[#D4537E] text-white py-3 rounded-2xl font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                }
            });
            return;
        }
    };

    return (
        <div id="contacto" className="bg-[#FBEAF0] py-12 md:py-20 scroll-mt-20">
            <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-gradient-to-b from-[#FBEAF0] to-[#FCF4F0] rounded-3xl p-8 md:p-10 space-y-6">
                    <div className="text-center space-y-2">
                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#8a3d5a]">
                            Cuéntanos más de tu bebé o bebés
                        </h2>
                    </div>

                    <form onSubmit={onSubmit} className="space-y-4">
                        <div className="relative">
                            <i className="ti ti-user absolute left-4 top-1/2 -translate-y-1/2 text-[#D4537E] pointer-events-none"></i>
                            <input
                                name="caregiverName"
                                type="text"
                                placeholder="Tu nombre*"
                                onChange={(e) =>
                                    handlerChangeInput(
                                        e.target.name,
                                        e.target.value,
                                    )
                                }
                                value={leadData.caregiverName}
                                className="w-full px-4 py-3 bg-white border border-[#f0dde4] rounded-xl text-sm focus:border-[#D4537E] focus:outline-none transition pl-11 placeholder:text-[#c4a9b4] text-[#c4a9b4] focus:text-[#745d66]"
                            />
                        </div>

                        <div className="relative">
                            <i className="ti ti-brand-whatsapp absolute left-4 top-1/2 -translate-y-1/2 text-[#D4537E] pointer-events-none"></i>
                            <input
                                name="caregiverWhatsapp"
                                type="tel"
                                inputMode="numeric"
                                placeholder="WhatsApp*"
                                onChange={(e) =>
                                    handlerChangeInput(
                                        e.target.name,
                                        e.target.value.replace(/\D/g, ""),
                                    )
                                }
                                value={leadData.caregiverWhatsapp}
                                className="w-full px-4 py-3 bg-white border border-[#f0dde4] rounded-xl text-sm focus:border-[#D4537E] focus:outline-none transition pl-11 placeholder:text-[#c4a9b4] text-[#c4a9b4] focus:text-[#745d66]"
                            />
                        </div>

                        <div className="relative">
                            <i className="ti ti-mail absolute left-4 top-1/2 -translate-y-1/2 text-[#D4537E] pointer-events-none"></i>
                            <input
                                name="caregiverEmail"
                                placeholder="Correo"
                                type="text"
                                onChange={(e) =>
                                    handlerChangeInput(
                                        e.target.name,
                                        e.target.value,
                                    )
                                }
                                value={leadData.caregiverEmail}
                                className="w-full px-4 py-3 bg-white border border-[#f0dde4] rounded-xl text-sm focus:border-[#D4537E] focus:outline-none transition pl-11 placeholder:text-[#c4a9b4] text-[#c4a9b4] focus:text-[#745d66]"
                            />
                        </div>

                        <div className="space-y-3">
                            {leadData.children.map((child, i) => {
                                return (
                                    <ChildForm
                                        key={`child_${i}`}
                                        handler={handlerChildInput}
                                        handlerRemove={handlerRemove}
                                        childInfo={child}
                                        index={i}
                                    />
                                );
                            })}
                            <span className="font-semibold text-[#993556] text-sm md:text-base">
                                No ingreses información médica, diagnósticos u
                                otros datos sensibles en el campo de Información
                                adicional.
                            </span>
                        </div>

                        <button
                            type="button"
                            onClick={handlerAdd}
                            className="text-sm text-[#D4537E] hover:text-[#993556] font-semibold flex items-center gap-2 transition"
                        >
                            <i className="ti ti-plus"></i>
                            Agregar otro bebé
                        </button>

                        <div className="border-t border-[#f0dde4] pt-4">
                            <div className="flex items-start gap-3">
                                <input
                                    name="caregiverDataAuthorization"
                                    type="checkbox"
                                    onChange={(e) =>
                                        handlerCheckBox(e.target.checked)
                                    }
                                    checked={
                                        leadData.caregiverDataAuthorization
                                    }
                                    className="mt-1 accent-[#D4537E] cursor-pointer"
                                />
                                <span className="text-xs md:text-sm text-[#7d6b6b]">
                                    Autorizo el tratamiento de mis datos
                                    personales y, cuando los suministre, de los
                                    datos personales del menor, de acuerdo con
                                    la Política de Tratamiento de Datos
                                    Personales. Declaro que soy padre, madre o
                                    representante legal del menor y que estoy
                                    facultado(a) para otorgar esta autorización.
                                </span>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#D85A30] to-[#D4537E] text-white py-3 rounded-2xl font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                        >
                            <i className="ti ti-send"></i>
                            Enviar
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};
