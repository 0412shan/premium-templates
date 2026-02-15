import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import TemplateSelection from "../../outline/components/TemplateSelection";
import { Template } from "../../outline/types/index";
import { Paintbrush } from "lucide-react";
import { useLayout } from "../../context/LayoutContext";

interface TemplateSelectorDialogProps {
    onSelect: (templateId: string) => void;
    selectedTemplateId: string | null;
}

export const TemplateSelectorDialog: React.FC<TemplateSelectorDialogProps> = ({ onSelect, selectedTemplateId }) => {
    const [open, setOpen] = useState(false);
    const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
    const { getLayoutsByTemplateID, getTemplateSetting, getAllTemplateIDs } = useLayout();

    // Sync selectedTemplate based on ID if provided
    useEffect(() => {
        if (selectedTemplateId && !selectedTemplate) {
            // We need to reconstruct the template object slightly to satisfy the type
            // or just rely on TemplateSelection matching by ID if it did... 
            // but TemplateSelection takes the whole object.
            // Let's try to find it.
            const settings = getTemplateSetting(selectedTemplateId);
            if (settings) {
                const slides = getLayoutsByTemplateID(selectedTemplateId);
                setSelectedTemplate({
                    id: selectedTemplateId,
                    name: settings.templateName || selectedTemplateId,
                    description: settings.description || "",
                    ordered: settings.ordered || false,
                    default: settings.default || false,
                    slides: slides
                });
            }
        }
    }, [selectedTemplateId, getTemplateSetting, getLayoutsByTemplateID]);

    const handleSelect = (template: Template) => {
        setSelectedTemplate(template);
        onSelect(template.id);
        setOpen(false);
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" className="gap-2 font-instrument_sans font-medium bg-blue-100 border-blue-200 hover:bg-blue-100 text-black">
                    <Paintbrush className="w-4 h-4" />
                    {selectedTemplate ? selectedTemplate.name : "Select Style"}
                </Button>
            </DialogTrigger>
            <DialogContent className="max-w-5xl max-h-[85vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Select Presentation Style</DialogTitle>
                </DialogHeader>
                <div className="py-4">
                    <TemplateSelection
                        selectedTemplate={selectedTemplate}
                        onSelectTemplate={handleSelect}
                    />
                </div>
            </DialogContent>
        </Dialog>
    );
};
