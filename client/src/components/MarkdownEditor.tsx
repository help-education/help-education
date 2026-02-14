import React, { useState } from 'react';
import MDEditor from '@uiw/react-md-editor';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Eye, Edit2, Code } from 'lucide-react';

interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  minHeight?: number;
}

export function MarkdownEditor({ 
  value, 
  onChange, 
  placeholder = '输入内容，支持Markdown格式...',
  minHeight = 300 
}: MarkdownEditorProps) {
  const [mode, setMode] = useState<'edit' | 'preview' | 'split'>('edit');

  return (
    <div className="border rounded-lg overflow-hidden" data-color-mode="light">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-3 py-2 bg-slate-50 border-b">
        <div className="flex items-center gap-1">
          <Button
            type="button"
            variant={mode === 'edit' ? 'secondary' : 'ghost'}
            size="sm"
            onClick={() => setMode('edit')}
          >
            <Edit2 className="h-4 w-4 mr-1" />
            编辑
          </Button>
          <Button
            type="button"
            variant={mode === 'split' ? 'secondary' : 'ghost'}
            size="sm"
            onClick={() => setMode('split')}
          >
            <Code className="h-4 w-4 mr-1" />
            分屏
          </Button>
          <Button
            type="button"
            variant={mode === 'preview' ? 'secondary' : 'ghost'}
            size="sm"
            onClick={() => setMode('preview')}
          >
            <Eye className="h-4 w-4 mr-1" />
            预览
          </Button>
        </div>
        <span className="text-xs text-slate-500">支持Markdown格式</span>
      </div>

      {/* Editor */}
      <MDEditor
        value={value}
        onChange={(val) => onChange(val || '')}
        preview={mode === 'edit' ? 'edit' : mode === 'preview' ? 'preview' : 'live'}
        height={minHeight}
        textareaProps={{
          placeholder,
        }}
        hideToolbar={true}
        visibleDragbar={false}
      />
    </div>
  );
}

// Simple preview component for displaying markdown content
export function MarkdownPreview({ content }: { content: string }) {
  return (
    <div data-color-mode="light">
      <MDEditor.Markdown source={content} />
    </div>
  );
}

export default MarkdownEditor;
