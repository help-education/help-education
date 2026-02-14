import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

interface UseProgramClickOptions {
  onNavigateToProgram?: (programId: number) => void;
}

export function useProgramClick(options?: UseProgramClickOptions) {
  const { data: programs, isLoading } = trpc.programs.listAll.useQuery();
  let navigate: ReturnType<typeof useNavigate> | null = null;
  try {
    navigate = useNavigate();
  } catch {
    // Not inside a router context
  }

  const handleProgramClick = (programNameEn: string, programNameZh: string) => {
    if (isLoading || !programs) {
      toast.info('正在加载课程数据，请稍后再试...', {
        description: 'Loading program data, please try again shortly.',
        duration: 2000,
      });
      return;
    }

    // 在CMS数据库中查找匹配的课程
    // 优先精确匹配，再尝试模糊匹配
    const matchedProgram = programs?.find(p => {
      const dbNameEn = (p.nameEn || '').toLowerCase();
      const dbNameZh = p.name || '';
      return dbNameEn === programNameEn.toLowerCase() || dbNameZh === programNameZh;
    }) ?? programs?.find(p => {
      const dbNameZh = p.name || '';
      const dbNameEn = (p.nameEn || '').toLowerCase();
      const inputEn = programNameEn.toLowerCase();
      return (
        dbNameEn.includes(inputEn) ||
        dbNameZh.includes(programNameZh) ||
        inputEn.includes(dbNameEn) ||
        programNameZh.includes(dbNameZh)
      );
    });

    if (matchedProgram) {
      if (matchedProgram.isEnabled) {
        if (options?.onNavigateToProgram) {
          options.onNavigateToProgram(matchedProgram.id);
        } else if (navigate) {
          navigate(`/program/${matchedProgram.id}`);
          window.scrollTo(0, 0);
        }
      } else {
        toast.info('该课程详情页正在建设中，敬请期待！', {
          description: 'This program page is under construction.',
          duration: 3000,
        });
      }
    } else {
      toast.info('该课程详情页正在建设中，敬请期待！', {
        description: 'This program page is under construction.',
        duration: 3000,
      });
    }
  };

  return { handleProgramClick, programs };
}
