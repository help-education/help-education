import { useRef, useMemo, useEffect, useState } from 'react';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  height?: string;
}

export function RichTextEditor({ value, onChange, placeholder, height = '400px' }: RichTextEditorProps) {
  const quillRef = useRef<ReactQuill>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(true);
  const uploadMutation = trpc.media.upload.useMutation();

  // Safely clean up Quill DOM on unmount to prevent removeChild errors
  useEffect(() => {
    return () => {
      setMounted(false);
      // Quill modifies the DOM directly, which conflicts with React's virtual DOM.
      // On unmount, we clear the container's innerHTML to prevent React from
      // trying to removeChild on nodes that Quill has already moved/removed.
      if (containerRef.current) {
        const container = containerRef.current;
        // Defer cleanup to after React's unmount cycle
        setTimeout(() => {
          try {
            container.innerHTML = '';
          } catch {
            // Ignore cleanup errors
          }
        }, 0);
      }
    };
  }, []);

  // Image upload handler
  const imageHandler = () => {
    const input = document.createElement('input');
    input.setAttribute('type', 'file');
    input.setAttribute('accept', 'image/*');
    input.click();

    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return;

      if (file.size > 5 * 1024 * 1024) {
        toast.error('图片大小不能超过5MB');
        return;
      }

      if (!file.type.startsWith('image/')) {
        toast.error('只能上传图片文件');
        return;
      }

      try {
        const loadingToast = toast.loading('正在上传图片...');

        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = async () => {
          try {
            const base64 = reader.result as string;
            
            const result = await uploadMutation.mutateAsync({
              filename: file.name,
              contentType: file.type,
              base64Data: base64,
              folder: 'editor-uploads',
            });

            const quill = quillRef.current?.getEditor();
            if (quill && mounted) {
              const range = quill.getSelection(true);
              quill.insertEmbed(range.index, 'image', result.url);
              quill.setSelection(range.index + 1, 0);
            }

            toast.dismiss(loadingToast);
            toast.success('图片上传成功');
          } catch (error) {
            toast.dismiss(loadingToast);
            toast.error('图片上传失败: ' + (error as Error).message);
          }
        };

        reader.onerror = () => {
          toast.error('读取图片文件失败');
        };
      } catch (error) {
        toast.error('图片上传失败: ' + (error as Error).message);
      }
    };
  };

  const modules = useMemo(() => ({
    toolbar: {
      container: [
        [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
        [{ 'font': [] }],
        [{ 'size': ['small', false, 'large', 'huge'] }],
        ['bold', 'italic', 'underline', 'strike'],
        [{ 'color': [] }, { 'background': [] }],
        [{ 'script': 'sub' }, { 'script': 'super' }],
        [{ 'list': 'ordered' }, { 'list': 'bullet' }],
        [{ 'indent': '-1' }, { 'indent': '+1' }],
        [{ 'direction': 'rtl' }],
        [{ 'align': [] }],
        ['blockquote', 'code-block'],
        ['link', 'image', 'video'],
        ['clean']
      ],
      handlers: {
        image: imageHandler
      }
    },
    clipboard: {
      matchVisual: false
    },
  }), []);

  const formats = [
    'header', 'font', 'size',
    'bold', 'italic', 'underline', 'strike',
    'color', 'background',
    'script',
    'list', 'bullet', 'indent',
    'direction', 'align',
    'blockquote', 'code-block',
    'link', 'image', 'video'
  ];

  return (
    <div className="rich-text-editor" ref={containerRef} style={{ height }}>
      <ReactQuill
        ref={quillRef}
        theme="snow"
        value={value}
        onChange={onChange}
        modules={modules}
        formats={formats}
        placeholder={placeholder}
        style={{ height: `calc(${height} - 42px)` }}
      />
      <style>{`
        .rich-text-editor .ql-container {
          font-size: 14px;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
        }
        .rich-text-editor .ql-editor {
          min-height: 200px;
        }
        .rich-text-editor .ql-editor.ql-blank::before {
          color: #94a3b8;
          font-style: normal;
        }
      `}</style>
    </div>
  );
}
