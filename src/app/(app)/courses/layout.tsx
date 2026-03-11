import React from "react";

export const metadata = {
    title: "Курсы"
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