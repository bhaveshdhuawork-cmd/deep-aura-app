import React from "react";
import { ArrowRightIcon } from "@radix-ui/react-icons";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import "./bento-grid.css";

const BentoGrid = ({ children, className }) => {
    return (
        <div
            className={cn("bento-layout", className)}
        >
            {children}
        </div>
    );
};

const BentoCard = ({ name, className, background, Icon, description, href, cta }) => (
    <div
        key={name}
        className={cn("bento-card group", className)}
    >
        <div className="bento-bg">{background}</div>
        <div className="bento-content group-hover-translate">
            <Icon className="bento-icon" style={{ width: 48, height: 48 }} />
            <h3 className="bento-title">{name}</h3>
            <p className="bento-desc">{description}</p>
        </div>
        <div className="bento-cta">
            <Button variant="ghost" asChild size="sm" className="pointer-events-auto">
                <a href={href}>
                    {cta}
                    <ArrowRightIcon style={{ marginLeft: 8, width: 16, height: 16 }} />
                </a>
            </Button>
        </div>
        <div className="bento-overlay" />
    </div>
);

export { BentoCard, BentoGrid };
