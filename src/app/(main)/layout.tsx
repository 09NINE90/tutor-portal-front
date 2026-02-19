import React from "react";

export const metadata = {
    title: "Главная"
};

export default function AppGroupLayout({
                                           children,
                                       }: {
    children: React.ReactNode;
}) {
    return (
        <>
            {children}
        </>
    );
}