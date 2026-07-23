import type {NavigationOptions} from "@/types/navigation.ts";

export const ROUTES = {
    HOME: "/",
    ABOUT: "/about",
    JOIN: "/join-us"
}

export const NAVIGATION_ITEMS: NavigationOptions[] = [
    {
        label: "Accueil",
        path: ROUTES.HOME
    },
    {
        label: "A propos",
        path: ROUTES.ABOUT
    }
];