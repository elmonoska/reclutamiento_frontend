import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { getCatalogs } from "../api/job-posting";
import { EMPTY_CATALOGS } from "../constants/catalog";
import type { TApiResponseCatalogs } from "../types/api.type";

type TCatalogContext = {
    catalogs: TApiResponseCatalogs;
    isLoadingCatalogs: boolean;
};

const CatalogContext = createContext<TCatalogContext | undefined>(undefined);

export function CatalogProvider({ children }: { children: ReactNode }) {
    const [catalogs, setCatalogs] = useState<TApiResponseCatalogs>(EMPTY_CATALOGS);
    const [isLoadingCatalogs, setIsLoadingCatalogs] = useState(true);

    useEffect(() => {
        async function loadCatalogs() {
            try {
                const res = await getCatalogs();
                if (res.success) {
                    setCatalogs(res.data);
                }
            } catch (error) {
                console.error("Error al obtener los catálogos:", error);
            } finally {
                setIsLoadingCatalogs(false);
            }
        }

        loadCatalogs();
    }, []);

    return (
        <CatalogContext.Provider value={{ catalogs, isLoadingCatalogs }}>
            {children}
        </CatalogContext.Provider>
    );
}

export function useCatalogs() {
    const ctx = useContext(CatalogContext);
    if (ctx === undefined) {
        throw new Error("useCatalogs debe usarse dentro de un CatalogProvider");
    }
    return ctx;
}
