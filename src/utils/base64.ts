class Base64 {
    toBlobUrl(base64: string): string {
        const dataUrl = this.toDataUrl(base64);
        const mimeType = this.getMimeTypeFromBase64(dataUrl) || 'image/png';
        const base64Data = dataUrl.replace(/^data:image\/\w+;base64,/, '');

        const byteCharacters = atob(base64Data);
        const byteNumbers = Array.from({ length: byteCharacters.length });

        for (let i = 0; i < byteCharacters.length; i++) {
            byteNumbers[i] = byteCharacters.charCodeAt(i);
        }

        const byteArray = new Uint8Array(byteNumbers as number[]);
        const blob = new Blob([byteArray], { type: mimeType });

        return URL.createObjectURL(blob);
    }

    getMimeTypeFromBase64(base64: string): string | null {
        const match = base64.match(/^data:image\/([a-zA-Z]+);base64,/);
        return match ? match[1] : null;
    }

    private toDataUrl(base64: string): string {
        if (this.isBase64Image(base64)) {
            return base64;
        }

        // 尝试检测类型
        const mimeType = this.guessMimeType(base64) || 'image/png';
        return `data:${mimeType};base64,${base64}`;
    }

    isBase64Image(str: string): boolean {
        return /^data:image\/[a-zA-Z]+;base64,/.test(str);
    }

    guessMimeType(base64: string): string | null {
        // 通过前几个字符猜测类型
        if (base64.startsWith('/9j/') || base64.startsWith('/9j/4AAQ')) {
            return 'image/jpeg';
        } else if (base64.startsWith('iVBORw0KGgo')) {
            return 'image/png';
        } else if (base64.startsWith('R0lGODlh')) {
            return 'image/gif';
        } else if (base64.startsWith('UklGR')) {
            return 'image/webp';
        }
        return null;
    }
}

export const base64 = new Base64();
