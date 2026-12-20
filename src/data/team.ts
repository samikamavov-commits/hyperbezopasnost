export type TeamMember = {
  name: string;
  role: string;
  experience: string;
  focus: string;
  placeholder: boolean;
};

export const team: TeamMember[] = [
  {
    name: '[Имя Фамилия]', // TODO: реальное имя
    role: 'Руководитель практики пентеста',
    experience: 'Опыт в тестировании инфраструктуры и прикладных систем. [Уточнить годы и проекты]',
    focus: 'Внешний периметр, Active Directory, сценарии атак',
    placeholder: true,
  },
  {
    name: '[Имя Фамилия]',
    role: 'Ведущий специалист по AppSec',
    experience: 'Опыт в аудите веб-приложений, API и мобильных продуктов. [Уточнить]',
    focus: 'OWASP ASVS, контроль доступа, бизнес-логика',
    placeholder: true,
  },
  {
    name: '[Имя Фамилия]',
    role: 'Консультант по комплаенсу и ИБ-процессам',
    experience: 'Опыт в подготовке к аудитам и выстраивании мер защиты. [Уточнить]',
    focus: 'ISO 27001, PCI DSS, ГОСТ Р 57580, 152-ФЗ',
    placeholder: true,
  },
  {
    name: '[Имя Фамилия]',
    role: 'Инженер по мониторингу и реагированию',
    experience: 'Опыт в SOC-процессах, обнаружении и разборе инцидентов. [Уточнить]',
    focus: 'SIEM, IR-плейбуки, управление уязвимостями',
    placeholder: true,
  },
];
