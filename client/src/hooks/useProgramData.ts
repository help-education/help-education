import { trpc } from '@/lib/trpc';

export interface ProgramItem {
  id: number;
  programType: 'undergraduate' | 'postgraduate';
  faculty: string;
  name: string;
  nameEn: string;
  description: string;
  descriptionEn: string;
  tags: string[];
  tagsEn: string[];
  isEnabled: boolean;
  hasContent: boolean;
  contentUrl: string;
}

export function useProgramData(programType?: 'undergraduate' | 'postgraduate') {
  const { data: programs, isLoading, error } = trpc.programs.list.useQuery(
    programType ? { programType } : {}
  );
  
  const transformedPrograms: ProgramItem[] = (programs || []).map(item => ({
    id: item.id,
    programType: item.programType as 'undergraduate' | 'postgraduate',
    faculty: item.faculty,
    name: item.name,
    nameEn: item.nameEn || item.name,
    description: item.description || '',
    descriptionEn: item.descriptionEn || item.description || '',
    tags: item.tags ? JSON.parse(item.tags) : [],
    tagsEn: item.tagsEn ? JSON.parse(item.tagsEn) : [],
    isEnabled: item.isEnabled ?? false,
    hasContent: item.hasContent ?? false,
    contentUrl: item.contentUrl || '',
  }));

  return {
    programs: transformedPrograms,
    isLoading,
    error,
  };
}

export function useProgramDetail(id: number | null) {
  const { data: program, isLoading, error } = trpc.programs.get.useQuery(
    { id: id! },
    { enabled: !!id }
  );

  const transformedProgram: ProgramItem | null = program ? {
    id: program.id,
    programType: program.programType as 'undergraduate' | 'postgraduate',
    faculty: program.faculty,
    name: program.name,
    nameEn: program.nameEn || program.name,
    description: program.description || '',
    descriptionEn: program.descriptionEn || program.description || '',
    tags: program.tags ? JSON.parse(program.tags) : [],
    tagsEn: program.tagsEn ? JSON.parse(program.tagsEn) : [],
    isEnabled: program.isEnabled ?? false,
    hasContent: program.hasContent ?? false,
    contentUrl: program.contentUrl || '',
  } : null;

  return {
    program: transformedProgram,
    isLoading,
    error,
  };
}
