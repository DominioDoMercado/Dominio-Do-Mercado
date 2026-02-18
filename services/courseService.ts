
import { Course, Module, Lesson } from '../types';

const COURSE_STORAGE_KEY = 'dominio_mercado_courses_v1';

const INITIAL_COURSES: Course[] = [
  {
    id: "tiktok-shop",
    title: "Mestre do TikTok Shop",
    description: "Domine a plataforma que mais cresce no mundo. Aprenda a criar loja, viralizar produtos e vender milhões.",
    thumbnail: "https://lf-tt4b.tiktokcdn.com/obj/i18nblog/tt4b_cms/en-US/tipdilz7wysq-1G3jXk0m2KjIkHZYMkIs6F.gif",
    thumbnailType: 'image',
    price: 0, 
    modules: [
      {
        id: "tt-mod-1",
        title: "Introdução ao TikTok Shop",
        lessons: [
          { id: "tt-1", title: "Configurando sua conta", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "10:00" },
          { id: "tt-2", title: "Algoritmo Explicado", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "15:30" },
        ]
      },
      {
        id: "tt-mod-2",
        title: "Estratégias de Viralização",
        lessons: [
          { id: "tt-3", title: "Hooks que convertem", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "12:00" },
        ]
      }
    ]
  },
  {
    id: "shopee-elite",
    title: "Shopee Elite 2.0",
    description: "Do zero ao topo na Shopee. Estratégias de ads, decoração de loja e atendimento automatizado.",
    thumbnail: 'https://d2fy7spvltzu3v.cloudfront.net/9clyy%2Fpreview%2F75534240%2Fmain_large.gif?response-content-disposition=inline%3Bfilename%3D"main_large.gif"%3B&response-content-type=image%2Fgif&Expires=1771389602&Signature=N4ZmDAV~-rFRp5WSgQS~pvXOJH2SeA5wUYzFJjeIMtM9kpi60VGjlFWDCMhzOJK~3qRnn5lqKsSyNeZBFMTrlaR-N20fKpPv1Tpv5gOzTYnZqEf4t6-LqzDLNgcm14BcJAUdNNqY18Smqilk188Ua7uDHsdxXWRCLd82wstuhLP~sYqO5d20YisJCtNvTtnuFtCPT71GRWuE1D6LP940GxfWflc0fQCuAkT2myngFmFYjlXr1hJwvMB0Gu0QB2ZVuUkpEJ2byWVCf~JhqT1JgiSlE6FcblBTX9sZeupJnKcjN7ZH6uDGHBsawE4N5hSxJZ6PHPtwwG3MImXBa6cdZA__&Key-Pair-Id=APKAJT5WQLLEOADKLHBQ',
    thumbnailType: 'image',
    price: 0,
    modules: [
      {
        id: "sh-mod-1",
        title: "Primeiros Passos",
        lessons: [
          { id: "sh-1", title: "Criando conta de vendedor", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "08:00" }
        ]
      }
    ]
  },
  {
    id: "fornecedores-ouro",
    title: "Lista de Fornecedores de Ouro",
    description: "Acesso exclusivo aos maiores fornecedores do Brasil e China. Dropshipping e Estoque Nacional.",
    thumbnail: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1000&auto=format&fit=crop",
    thumbnailType: 'image',
    price: 0,
    modules: [
      {
        id: "fo-mod-1",
        title: "Importação Simplificada",
        lessons: [
          { id: "fo-1", title: "Como negociar com chineses", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "20:00" }
        ]
      }
    ]
  }
];

export const getCourses = (): Course[] => {
  const stored = localStorage.getItem(COURSE_STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(COURSE_STORAGE_KEY, JSON.stringify(INITIAL_COURSES));
    return INITIAL_COURSES;
  }
  return JSON.parse(stored);
};

export const getCourseById = (id: string): Course | undefined => {
  const courses = getCourses();
  return courses.find(c => c.id === id);
}

export const saveCourse = (course: Course) => {
  const courses = getCourses();
  const index = courses.findIndex(c => c.id === course.id);
  
  if (index >= 0) {
    courses[index] = course;
  } else {
    courses.push(course);
  }
  
  localStorage.setItem(COURSE_STORAGE_KEY, JSON.stringify(courses));
};

export const deleteCourse = (courseId: string) => {
  const courses = getCourses();
  const filtered = courses.filter(c => c.id !== courseId);
  localStorage.setItem(COURSE_STORAGE_KEY, JSON.stringify(filtered));
};
