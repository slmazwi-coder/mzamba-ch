export interface StaffMember {
  name: string;
  position: string;
  subject?: string;
  departmentHead?: string;
  classTeacherFor?: string;
  categories: string[];
  image?: string;
  imgPosition?: string;
  supportOrder?: number;
}

export const staffData: StaffMember[] = [
  {
    name: 'Mrs Y.H. Magidela',
    position: 'Principal',
    categories: ['Management', 'Subject Teachers'],
    image: '',
    imgPosition: 'center center',
  },
  {
    name: 'Deputy Principal (TBC)',
    position: 'Deputy Principal',
    categories: ['Management', 'Subject Teachers'],
  },
  {
    name: 'Head of Department (TBC)',
    position: 'Head of Department',
    categories: ['Management', 'Subject Teachers'],
  },
  {
    name: 'Teacher (TBC)',
    position: 'Subject Teacher',
    subject: 'Languages',
    categories: ['Subject Teachers'],
  },
  {
    name: 'Teacher (TBC)',
    position: 'Subject Teacher',
    subject: 'Mathematics / Mathematical Literacy',
    categories: ['Subject Teachers'],
  },
  {
    name: 'Teacher (TBC)',
    position: 'Subject Teacher',
    subject: 'History / Geography',
    categories: ['Subject Teachers'],
  },
  {
    name: 'Teacher (TBC)',
    position: 'Subject Teacher',
    subject: 'Accounting / Economics / Business Studies',
    categories: ['Subject Teachers'],
  },
  {
    name: 'Teacher (TBC)',
    position: 'Subject Teacher',
    subject: 'Agricultural Sciences',
    categories: ['Subject Teachers'],
  },
  {
    name: 'Class Teacher 8A (TBC)',
    position: 'Class Teacher',
    classTeacherFor: '8A',
    categories: ['Class Teachers', 'Subject Teachers'],
  },
  {
    name: 'Class Teacher 8B (TBC)',
    position: 'Class Teacher',
    classTeacherFor: '8B',
    categories: ['Class Teachers', 'Subject Teachers'],
  },
  {
    name: 'Class Teacher 9A (TBC)',
    position: 'Class Teacher',
    classTeacherFor: '9A',
    categories: ['Class Teachers', 'Subject Teachers'],
  },
  {
    name: 'Class Teacher 10A (TBC)',
    position: 'Class Teacher',
    classTeacherFor: '10A',
    categories: ['Class Teachers', 'Subject Teachers'],
  },
  {
    name: 'Class Teacher 11A (TBC)',
    position: 'Class Teacher',
    classTeacherFor: '11A',
    categories: ['Class Teachers', 'Subject Teachers'],
  },
  {
    name: 'Class Teacher 12A (TBC)',
    position: 'Class Teacher',
    classTeacherFor: '12A',
    categories: ['Class Teachers', 'Subject Teachers'],
  },
  {
    name: 'Administrative Officer (TBC)',
    position: 'Support Staff',
    categories: ['Support Staff'],
    supportOrder: 1,
  },
  {
    name: 'General Assistant (TBC)',
    position: 'Support Staff',
    categories: ['Support Staff'],
    supportOrder: 2,
  },
];
