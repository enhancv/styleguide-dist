import React from "react";
import "../../tokens/components/callout.css";
import type { UiIconName } from "../Icon/Icon";
/** The Figma Type axis. */
export type CalloutType = "info" | "neutral" | "success" | "warning" | "error" | "discovery";
/** The Figma Fill axis: the Type's tint, or the white Card surface. */
export type CalloutFill = "tone" | "white";
/** The Figma Layout axis. Inline falls back to Stacked under 640px. */
export type CalloutLayout = "stacked" | "inline";
/** The title's element: a heading at the right level, or plain text. */
export type CalloutTitleElement = "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "div";
export interface CalloutAction {
    /** The button label: a verb for what happens ("Upgrade to PRO", "Try again"). */
    label: string;
    onClick: React.MouseEventHandler<HTMLButtonElement>;
}
export interface CalloutLink {
    /** Names the destination ("About sharing"), not "Learn more". */
    label: string;
    /** App-internal paths go through the ButtonConfigContext router Link. */
    href: string;
    onClick?: React.MouseEventHandler<HTMLAnchorElement>;
    target?: React.HTMLAttributeAnchorTarget;
    rel?: string;
}
interface CalloutOwnProps {
    /** Figma Type: the tone, the default glyph and the `announce` role. Default `"info"`. */
    type?: CalloutType;
    /** Figma Fill. `"white"` for the grey app background and tinted or busy surfaces. Default `"tone"`. */
    fill?: CalloutFill;
    /** Figma Layout. `"inline"` puts the actions on the right, from 640px wide. Default `"stacked"`. */
    layout?: CalloutLayout;
    /** The title's element. Default `"h3"`. */
    titleAs?: CalloutTitleElement;
    /**
     * Figma "Show icon" and its glyph swap: `false` hides it, an icon name
     * replaces the Type's default (`"wand-sparkles"` for AI, `"crown"` for PRO).
     * Keep the default glyph on Success, Warning and Error.
     */
    icon?: false | UiIconName;
    /** Figma "Show button": one small secondary neutral Button. */
    action?: CalloutAction;
    /** Figma "Show link": a small neutral Link after the button. */
    link?: CalloutLink;
    /** Figma "Show close": the close button renders when this is set. */
    onDismiss?: React.MouseEventHandler<HTMLButtonElement>;
    /** The close button's accessible name. Default `"Dismiss"`. */
    dismissLabel?: string;
    /**
     * For a callout that appears after something the person did: reads the
     * title and description out once, when it mounts, through a visually
     * hidden live region: `role="status"` (Neutral, Info, Success, Discovery)
     * or `role="alert"` (Warning, Error). To announce again, remount it (a new
     * `key`). A callout on the page when it loads stays static.
     */
    announce?: boolean;
}
/** Copy that can render: not null, undefined or a boolean. (An empty string still type-checks; it renders nothing.) */
type CalloutText = Exclude<React.ReactNode, null | undefined | boolean>;
/** Figma "Keep Title or Description on": a callout needs at least one. */
type CalloutCopy = {
    /** What's going on: sentence case, no full stop, about 8 words. */
    title: CalloutText;
    /** Figma Description: what to do, one or two sentences. */
    children?: React.ReactNode;
} | {
    title?: React.ReactNode;
    children: CalloutText;
};
/**
 * `data-callout-color`, `data-type`, `data-fill` and `data-layout` are the
 * component's own styling hooks: a caller's value for them is replaced.
 */
export type CalloutProps = CalloutOwnProps & CalloutCopy & Omit<React.ComponentPropsWithoutRef<"div">, keyof CalloutOwnProps | "title" | "children">;
/**
 * A persistent message inside the page, about the section it sits in: a
 * status, a problem to fix, guidance before an action, or a tip. Figma's
 * Callout set. Presentational: remembering a dismissal, and moving focus
 * after it, belong to the caller.
 */
export declare const Callout: React.ForwardRefExoticComponent<CalloutProps & React.RefAttributes<HTMLDivElement>>;
export {};
