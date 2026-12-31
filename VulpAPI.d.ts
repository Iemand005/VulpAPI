// Core type definitions for the VulpAPI library.
/// <reference path="../WebGraphics/types.d.ts" />
// The OS and apps import these via a reference to this file.

export {};

declare global {
	interface AudioVisualizerData {
		frequencyBins?: Uint8Array;
		timeDomain?: Uint8Array;
		binCount?: number;
		timestamp?: number;
	}

	interface VulpOS {
		wm: WindowManager;
		windowManager: WindowManager;
		fs: OmniFS;
		am: AppManager;
		settings: SettingsService;
		flags: Flags;
		Helpers: typeof Helpers;
		UIBuilder: typeof UIBuilder;
		graphics: GraphicsAPI;
		requestGraphics(cb?: (api: GraphicsAPI) => void): GraphicsAPI;
		/** Latest audio visualizer data packet pushed by the music app. */
		audioVisualizerData: AudioVisualizerData | null;
		/** Live audio visualizer API. */
		audioVisualizer: {
			data: AudioVisualizerData | null;
			register(callback: (data: AudioVisualizerData) => void): () => void;
			unregister(callback: (data: AudioVisualizerData) => void): void;
			push(data: AudioVisualizerData): void;
		};
		registerAudioVisualizer(callback: (data: AudioVisualizerData) => void): () => void;
		unregisterAudioVisualizer(callback: (data: AudioVisualizerData) => void): void;
		pushAudioVisualizerData(data: AudioVisualizerData): void;
		onAudioVisualizerData(callback: (data: AudioVisualizerData) => void): () => void;
		ui: {
			UI: any;
			Tab: any;
			TabScroller: typeof TabScroller;
		};
		to(element: string | Element): UIBuilder;
		newTag(type?: string): UIBuilder;
		open(path: string | File | URL | { appId?: string; name?: string; path?: string }): boolean;
		openFile(path: string, args?: any, cb?: VfsCallback<any>): void;
		openAppById(appId: string): Dialog | null;
		pushNotification(notification: Notification | string, appHint?: string | Application): HTMLElement | void;
		mountConfig(cb?: VfsCallback<void>): void;
		loadLayout(folder: string, cb: VfsCallback<{ [filename: string]: LayoutIconPosition }>): void;
		saveLayout(folder: string, icons: { [filename: string]: LayoutIconPosition }, cb?: VfsCallback<void>): void;
		loadIconLayout(cb: VfsCallback<{ [filename: string]: LayoutIconPosition }>): void;
		saveIconLayout(icons: { [filename: string]: LayoutIconPosition }, cb?: VfsCallback<void>): void;
		watchLayout(folder: string, fn: (icons: { [filename: string]: LayoutIconPosition }) => void): () => void;
	}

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
		| "get-mounted-directory"
		| "wallpaper-event";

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
