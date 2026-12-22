// Core type definitions for the VulpAPI library.
// The OS and apps import these via a reference to this file.

export {};

declare global {
	interface VulpOS {}

	type MessageType =
		| "dialog-state"
		| "open"
		| "window-size"
		| "window-move"
		| "window-open"
		| "window-close"
		| "window-maximize"
		| "windowMove"
		| "mouseUp"
		| "launchOverlay"
		| "prepareToLaunchOverlay"
		| "readyToLaunchOverlay"
		| "identify"
		| "identity"
		| "pip"
		| "visualizers"
		| "theme"
		| "settings-change"
		| "os"
		| "register-file-handler"
		| "mount-directory"
		| "get-mounted-directory";

	interface LVMessenger {
		broadcast(target: any, type: MessageType, data?: any, id?: string): void;
		receive(callback: (type: MessageType, data: any, id?: string) => void, destroyWhenType?: MessageType): any;
		broadcastToParent(type: MessageType, message?: any, id?: string, callback?: (response: any) => void): void;
		get(type: MessageType, callback?: (response: any) => void): void;
		callParent(type: MessageType, message?: any): boolean;
		registerFileOpenHandler(callback: (data: any) => boolean): boolean;
		broadcastToChild(type: MessageType, iFrame: HTMLIFrameElement, message?: any): void;
		onHostBeingLVOS(callback: () => void): void;
		registerThemeChangeHandler(): void;
		getFrameForSource(source?: string): HTMLIFrameElement | null;
		fullscreenFrame(frame: HTMLIFrameElement): void;
		messageReceived: (type: MessageType, data: any, source?: any) => void;
	}

	declare var LVMessenger: LVMessenger;

	interface LoaderStatic {
		_onEventReady(target: any, modernEvent: string, fn: (ev?: Event) => any): void;
		onReady(fn: () => void): void;
		loadStyleSheet(url: string): void;
		loadScript(url: string, onLoad?: (ev?: Event) => any): void;
		onLoad: (() => void) | null;
		onVulpOS(callback: (os: VulpOS) => void): void;
		injectPolyfills(): void;
		_script: HTMLScriptElement | null;
	}

	declare var Loader: LoaderStatic;
}