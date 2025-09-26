export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}

export class NotesApp {
  private notes: Note[] = [];
  private currentNote: Note | null = null;
  private db: IDBDatabase | null = null;

  async init() {
    await this.initDatabase();
    await this.loadNotes();
    this.render();
    this.setupEventListeners();
  }

  private async initDatabase(): Promise<void> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open('NotesDB', 1);
      
      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        this.db = request.result;
        resolve();
      };
      
      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;
        if (!db.objectStoreNames.contains('notes')) {
          const store = db.createObjectStore('notes', { keyPath: 'id' });
          store.createIndex('createdAt', 'createdAt', { unique: false });
        }
      };
    });
  }

  private async loadNotes(): Promise<void> {
    if (!this.db) return;

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(['notes'], 'readonly');
      const store = transaction.objectStore('notes');
      const request = store.getAll();

      request.onsuccess = () => {
        this.notes = request.result.map((note: any) => ({
          ...note,
          createdAt: new Date(note.createdAt),
          updatedAt: new Date(note.updatedAt)
        }));
        resolve();
      };
      request.onerror = () => reject(request.error);
    });
  }

  private async saveNote(note: Note): Promise<void> {
    if (!this.db) return;

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(['notes'], 'readwrite');
      const store = transaction.objectStore('notes');
      const request = store.put(note);

      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  private async deleteNote(id: string): Promise<void> {
    if (!this.db) return;

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(['notes'], 'readwrite');
      const store = transaction.objectStore('notes');
      const request = store.delete(id);

      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  private render() {
    const app = document.querySelector<HTMLDivElement>('#app')!;
    app.innerHTML = `
      <div class="app-container">
        <header class="app-header">
          <h1>📝 Notes PWA</h1>
          <button id="new-note-btn" class="btn btn-primary">+ Tạo ghi chú mới</button>
        </header>
        
        <div class="app-content">
          <aside class="sidebar">
            <div class="search-box">
              <input type="text" id="search-input" placeholder="Tìm kiếm ghi chú..." />
            </div>
            <div class="notes-list" id="notes-list">
              ${this.renderNotesList()}
            </div>
          </aside>
          
          <main class="main-content">
            <div class="note-editor" id="note-editor">
              ${this.renderNoteEditor()}
            </div>
          </main>
        </div>
      </div>
    `;
  }

  private renderNotesList(): string {
    if (this.notes.length === 0) {
      return '<div class="empty-state">Chưa có ghi chú nào</div>';
    }

    return this.notes
      .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime())
      .map(note => `
        <div class="note-item ${this.currentNote?.id === note.id ? 'active' : ''}" 
             data-note-id="${note.id}">
          <h3 class="note-title">${this.escapeHtml(note.title || 'Ghi chú không có tiêu đề')}</h3>
          <p class="note-preview">${this.escapeHtml(note.content.substring(0, 100))}${note.content.length > 100 ? '...' : ''}</p>
          <div class="note-meta">
            <span class="note-date">${this.formatDate(note.updatedAt)}</span>
            <button class="delete-btn" data-note-id="${note.id}">🗑️</button>
          </div>
        </div>
      `).join('');
  }

  private renderNoteEditor(): string {
    if (!this.currentNote) {
      return `
        <div class="empty-editor">
          <h2>Chọn một ghi chú để chỉnh sửa</h2>
          <p>Hoặc tạo ghi chú mới bằng cách nhấn nút "Tạo ghi chú mới"</p>
        </div>
      `;
    }

    return `
      <div class="editor-header">
        <input type="text" id="note-title" placeholder="Tiêu đề ghi chú..." 
               value="${this.escapeHtml(this.currentNote.title)}" />
        <div class="editor-actions">
          <button id="save-note" class="btn btn-primary">Lưu</button>
          <button id="delete-note" class="btn btn-danger">Xóa</button>
        </div>
      </div>
      <div class="editor-content">
        <textarea id="note-content" placeholder="Viết ghi chú của bạn ở đây... (Hỗ trợ Markdown)">${this.escapeHtml(this.currentNote.content)}</textarea>
        <div class="markdown-preview" id="markdown-preview"></div>
      </div>
      <div class="editor-footer">
        <button id="toggle-preview" class="btn btn-secondary">Xem trước</button>
        <span class="char-count">${this.currentNote.content.length} ký tự</span>
      </div>
    `;
  }

  private setupEventListeners() {
    // New note button
    document.getElementById('new-note-btn')?.addEventListener('click', () => {
      this.createNewNote();
    });

    // Search functionality
    document.getElementById('search-input')?.addEventListener('input', (e) => {
      const query = (e.target as HTMLInputElement).value.toLowerCase();
      this.filterNotes(query);
    });

    // Note list clicks
    document.getElementById('notes-list')?.addEventListener('click', (e) => {
      const target = e.target as HTMLElement;
      const noteItem = target.closest('.note-item');
      const deleteBtn = target.closest('.delete-btn');
      
      if (deleteBtn) {
        const noteId = deleteBtn.getAttribute('data-note-id');
        if (noteId) this.deleteNoteById(noteId);
      } else if (noteItem) {
        const noteId = noteItem.getAttribute('data-note-id');
        if (noteId) this.selectNote(noteId);
      }
    });

    // Editor events
    document.getElementById('save-note')?.addEventListener('click', () => {
      this.saveCurrentNote();
    });

    document.getElementById('delete-note')?.addEventListener('click', () => {
      if (this.currentNote) {
        this.deleteNoteById(this.currentNote.id);
      }
    });

    document.getElementById('toggle-preview')?.addEventListener('click', () => {
      this.togglePreview();
    });

    // Auto-save on content change
    document.getElementById('note-content')?.addEventListener('input', () => {
      this.updateCharCount();
      this.autoSave();
    });

    document.getElementById('note-title')?.addEventListener('input', () => {
      this.autoSave();
    });
  }

  private createNewNote() {
    const newNote: Note = {
      id: Date.now().toString(),
      title: '',
      content: '',
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    this.notes.unshift(newNote);
    this.currentNote = newNote;
    this.render();
    this.setupEventListeners();
    
    // Focus on title input
    setTimeout(() => {
      document.getElementById('note-title')?.focus();
    }, 100);
  }

  private selectNote(noteId: string) {
    this.currentNote = this.notes.find(note => note.id === noteId) || null;
    this.render();
    this.setupEventListeners();
  }

  private async saveCurrentNote() {
    if (!this.currentNote) return;

    const titleInput = document.getElementById('note-title') as HTMLInputElement;
    const contentInput = document.getElementById('note-content') as HTMLTextAreaElement;

    if (titleInput && contentInput) {
      this.currentNote.title = titleInput.value.trim();
      this.currentNote.content = contentInput.value;
      this.currentNote.updatedAt = new Date();

      await this.saveNote(this.currentNote);
      this.render();
      this.setupEventListeners();
    }
  }

  private async deleteNoteById(noteId: string) {
    if (confirm('Bạn có chắc chắn muốn xóa ghi chú này?')) {
      await this.deleteNote(noteId);
      this.notes = this.notes.filter(note => note.id !== noteId);
      
      if (this.currentNote?.id === noteId) {
        this.currentNote = null;
      }
      
      this.render();
      this.setupEventListeners();
    }
  }

  private filterNotes(query: string) {
    const noteItems = document.querySelectorAll('.note-item');
    noteItems.forEach(item => {
      const title = item.querySelector('.note-title')?.textContent?.toLowerCase() || '';
      const preview = item.querySelector('.note-preview')?.textContent?.toLowerCase() || '';
      
      if (title.includes(query) || preview.includes(query)) {
        (item as HTMLElement).style.display = 'block';
      } else {
        (item as HTMLElement).style.display = 'none';
      }
    });
  }

  private togglePreview() {
    const contentTextarea = document.getElementById('note-content') as HTMLTextAreaElement;
    const previewDiv = document.getElementById('markdown-preview');
    const toggleBtn = document.getElementById('toggle-preview') as HTMLButtonElement;

    if (contentTextarea && previewDiv && toggleBtn) {
      if (contentTextarea.style.display === 'none') {
        // Show editor
        contentTextarea.style.display = 'block';
        previewDiv.style.display = 'none';
        toggleBtn.textContent = 'Xem trước';
      } else {
        // Show preview
        contentTextarea.style.display = 'none';
        previewDiv.style.display = 'block';
        previewDiv.innerHTML = this.renderMarkdown(contentTextarea.value);
        toggleBtn.textContent = 'Chỉnh sửa';
      }
    }
  }

  private renderMarkdown(text: string): string {
    // Simple markdown rendering
    return text
      .replace(/^# (.*$)/gim, '<h1>$1</h1>')
      .replace(/^## (.*$)/gim, '<h2>$1</h2>')
      .replace(/^### (.*$)/gim, '<h3>$1</h3>')
      .replace(/\*\*(.*)\*\*/gim, '<strong>$1</strong>')
      .replace(/\*(.*)\*/gim, '<em>$1</em>')
      .replace(/`(.*)`/gim, '<code>$1</code>')
      .replace(/\[([^\]]+)\]\(([^)]+)\)/gim, '<a href="$2" target="_blank">$1</a>')
      .replace(/\n/gim, '<br>');
  }

  private updateCharCount() {
    const contentInput = document.getElementById('note-content') as HTMLTextAreaElement;
    const charCount = document.querySelector('.char-count');
    
    if (contentInput && charCount) {
      charCount.textContent = `${contentInput.value.length} ký tự`;
    }
  }

  private autoSave() {
    // Debounced auto-save
    clearTimeout((this as any).autoSaveTimeout);
    (this as any).autoSaveTimeout = setTimeout(() => {
      this.saveCurrentNote();
    }, 2000);
  }

  private escapeHtml(text: string): string {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  private formatDate(date: Date): string {
    return new Intl.DateTimeFormat('vi-VN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  }
}
