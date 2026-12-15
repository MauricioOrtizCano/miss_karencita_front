import { ChildFormProps } from "@/types/lead";

export const ChildForm = ({
    handler,
    handlerRemove,
    childInfo,
    index,
}: ChildFormProps) => {
    return (
        <div className="bg-white rounded-2xl p-5 space-y-3 border border-[#f0dde4]">
            <div className="flex justify-between items-center">
                <h5 className="font-semibold text-[#993556] text-sm md:text-base">
                    Bebé {index + 1}
                </h5>
                <button
                    type="button"
                    onClick={() => handlerRemove(index)}
                    className="transition hover:rotate-12 hover:scale-125"
                >
                    <i className="ti ti-trash text-[#D85A30] text-lg hover:text-[#D4537E]"></i>
                </button>
            </div>
            <div className="relative">
                <i className="ti ti-mood-kid absolute left-4 top-1/2 -translate-y-1/2 text-[#D4537E] pointer-events-none"></i>
                <input
                    name="name"
                    placeholder="Nombre del bebé"
                    type="text"
                    onChange={(e) =>
                        handler(index, e.target.name, e.target.value)
                    }
                    value={childInfo.name}
                    className="w-full px-4 py-3 bg-white border border-[#f0dde4] rounded-xl text-sm focus:border-[#D4537E] focus:outline-none transition pl-11 placeholder:text-[#c4a9b4] text-[#c4a9b4] focus:text-[#745d66]"
                />
            </div>

            <div className="grid md:grid-cols-2 gap-3">
                <div className="relative">
                    <i className="ti ti-baby-carriage absolute left-4 top-1/2 -translate-y-1/2 text-[#D4537E] pointer-events-none"></i>
                    <select
                        name="ageRange"
                        onChange={(e) =>
                            handler(index, e.target.name, e.target.value)
                        }
                        value={childInfo.ageRange}
                        className="w-full px-4 py-2 bg-white border border-[#f0dde4] rounded-xl text-sm focus:border-[#D4537E] focus:outline-none transition pl-11 placeholder:text-[#c4a9b4] text-[#c4a9b4] focus:text-[#745d66]"
                    >
                        <option value="" disabled>
                            Rango de edad
                        </option>
                        <option value="6-8">6-8 meses</option>
                        <option value="9-12">9-12 meses</option>
                        <option value="13-18">13-18 meses</option>
                        <option value="19-24">19-24 meses</option>
                        <option value="25-36">25-36 meses</option>
                    </select>
                </div>

                <div className="relative">
                    <i className="ti ti-baby-bottle absolute left-4 top-1/2 -translate-y-1/2 text-[#D4537E] pointer-events-none"></i>
                    <select
                        name="gender"
                        onChange={(e) =>
                            handler(index, e.target.name, e.target.value)
                        }
                        value={
                            childInfo.gender === undefined
                                ? ""
                                : childInfo.gender
                        }
                        className="w-full px-4 py-2 bg-white border border-[#f0dde4] rounded-xl text-sm focus:border-[#D4537E] focus:outline-none transition pl-11 placeholder:text-[#c4a9b4] text-[#c4a9b4] focus:text-[#745d66]"
                    >
                        <option value="" disabled>
                            Selecciona género
                        </option>
                        <option value="femenino">Femenino</option>
                        <option value="masculino">Masculino</option>
                        <option value="no_dice">Prefiero no decirlo</option>
                    </select>
                </div>
            </div>

            <div className="relative">
                <i className="ti ti-file-text absolute left-4 top-1/2 -translate-y-1/2 text-[#D4537E] pointer-events-none"></i>
                <input
                    name="message"
                    placeholder="Información adicional (opcional)"
                    type="text"
                    onChange={(e) =>
                        handler(index, e.target.name, e.target.value)
                    }
                    value={
                        childInfo.message === undefined ? "" : childInfo.message
                    }
                    className="w-full px-4 py-2 bg-[#FFFCFA] border border-[#f0dde4] rounded-xl text-sm focus:border-[#D4537E] focus:outline-none transition pl-11 placeholder:text-[#c4a9b4] text-[#c4a9b4] focus:text-[#745d66]"
                />
            </div>
        </div>
    );
};
