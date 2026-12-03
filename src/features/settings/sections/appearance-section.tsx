import { Moon, Sun } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
    Field,
    FieldContent,
    FieldDescription,
    FieldGroup,
    FieldTitle,
} from "@/components/ui/field";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useAppStore, type AppSettings } from "@/stores/useAppStore";
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
    SETTINGS_CONTROL_CLASS,
    SETTINGS_FIELD_CLASS,
} from "./settings-primitives";

export function AppearanceSection() {
    const { theme, setTheme, appSettings, updateAppSetting } = useAppStore();

    return (
        <div className="flex flex-col gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>Theme and scale</CardTitle>
                    <CardDescription>Match the app chrome to your preferred contrast and interface density.</CardDescription>
                    <CardAction>
                        <Badge variant="secondary" className="capitalize">
                            {theme}
                        </Badge>
                    </CardAction>
                </CardHeader>
                <CardContent>
                    <FieldGroup>
                        <Field orientation="responsive" className={SETTINGS_FIELD_CLASS}>
                            <FieldContent>
                                <FieldTitle>App theme</FieldTitle>
                                <FieldDescription>Choose your preferred colour scheme.</FieldDescription>
                            </FieldContent>
                            <div className={SETTINGS_CONTROL_CLASS}>
                                <ToggleGroup
                                    aria-label="App theme"
                                    type="single"
                                    variant="outline"
                                    size="sm"
                                    spacing={1}
                                    value={theme}
                                    onValueChange={(value) => {
                                        if (!value) {
                                            return;
                                        }

                                        setTheme(value as "dark" | "light");
                                    }}
                                >
                                    <ToggleGroupItem value="dark">
                                        <Moon data-icon="inline-start" />
                                        Dark
                                    </ToggleGroupItem>
                                    <ToggleGroupItem value="light">
                                        <Sun data-icon="inline-start" />
                                        Light
                                    </ToggleGroupItem>
                                </ToggleGroup>
                            </div>
                        </Field>

                        <Field orientation="responsive" className={SETTINGS_FIELD_CLASS}>
                            <FieldContent>
                                <FieldTitle>UI zoom</FieldTitle>
                                <FieldDescription>Scale the entire workspace up or down.</FieldDescription>
                            </FieldContent>
                            <div className={SETTINGS_CONTROL_CLASS}>
                                <ToggleGroup
                                    type="single"
                                    variant="outline"
                                    size="sm"
                                    spacing={1}
                                    aria-label="UI zoom"
                                    value={String(appSettings.uiZoom)}
                                    onValueChange={(value) => {
                                        if (!value) {
                                            return;
                                        }

                                        updateAppSetting("uiZoom", Number(value) as AppSettings["uiZoom"]);
                                    }}
                                >
                                    {[100, 110, 125, 140, 150].map((zoom) => (
                                        <ToggleGroupItem key={zoom} value={String(zoom)}>
                                            {zoom}%
                                        </ToggleGroupItem>
                                    ))}
                                </ToggleGroup>
                            </div>
                        </Field>
                    </FieldGroup>
                </CardContent>
            </Card>
        </div>
    );
}
