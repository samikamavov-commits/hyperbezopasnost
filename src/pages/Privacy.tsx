import { Seo } from '@/components/Seo';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { site } from '@/data/site';
import { legal } from '@/data/legal';

export function PrivacyPage() {
  return (
    <>
      <Seo
        title="Политика конфиденциальности"
        description="Политика обработки персональных данных сайта «Гипербезопасность». Шаблон — требует проверки юристом перед публикацией."
        path="/privacy"
      />
      <section className="page-hero grain">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Политика конфиденциальности' }]} />
          <div className="page-hero-grid">
            <div>
              <p className="section-label"><span>ЮР</span><span aria-hidden="true">/</span><span>Документ</span></p>
              <h1>Политика конфиденциальности</h1>
            </div>
            <p className="muted" style={{ maxWidth: 520, lineHeight: 1.8 }}>
              Шаблон документа для публикации на сайте. Перед использованием его нужно проверить и адаптировать
              с юристом под реальные процессы компании.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-light">
        <div className="container legal-layout">
          <div className="legal-notice" role="note">
            <p className="mono legal-notice-label">Важно</p>
            <p>
              Это шаблон. Он не является юридической консультацией. Перед публикацией замените плейсхолдеры,
              проверьте соответствие 152-ФЗ и фактическим процессам обработки данных.
            </p>
          </div>

          <div className="legal-content">
            <p className="legal-meta mono">Дата обновления: {legal.privacyUpdated}</p>

            <h2>1. Общие положения</h2>
            <p>
              Настоящая политика определяет порядок обработки и защиты персональных данных пользователей сайта
              {` ${site.url} `}(далее — Сайт), который администрирует {legal.companyName}
              {legal.inn !== '[ИНН]' ? `, ИНН ${legal.inn}` : ''}{legal.ogrn !== '[ОГРН]' ? `, ОГРН ${legal.ogrn}` : ''} (далее — Оператор).
            </p>
            <p>
              Обращаясь через формы Сайта, пользователь подтверждает, что ознакомился с настоящей политикой.
            </p>

            <h2>2. Какие данные мы обрабатываем</h2>
            <p>Мы можем обрабатывать данные, которые вы добровольно указываете в форме заявки:</p>
            <ul>
              <li>имя;</li>
              <li>компания;</li>
              <li>адрес электронной почты или Telegram;</li>
              <li>номер телефона (если указан);</li>
              <li>сведения о задаче, которые вы описали в сообщении;</li>
              <li>технические данные: дата и время отправки, адрес страницы, с которой отправлена форма.</li>
            </ul>
            <p>
              Пожалуйста, не передавайте через форму пароли, ключи доступа, секреты, персональные данные третьих лиц
              и иные сведения, которые не нужны для первичного обращения.
            </p>

            <h2>3. Цели обработки</h2>
            <ul>
              <li>обработка входящего запроса и связь с вами по теме обращения;</li>
              <li>подготовка ответа, предложения или оценки задачи;</li>
              <li>заключение и исполнение договора, если обращение перерастёт в проект;</li>
              <li>обеспечение безопасности Сайта и предотвращение злоупотреблений.</li>
            </ul>

            <h2>4. Правовые основания</h2>
            <p>
              Обработка осуществляется на основании согласия пользователя, а также при необходимости — для заключения
              или исполнения договора по инициативе пользователя.
            </p>

            <h2>5. Передача и хранение</h2>
            <p>
              Оператор не продаёт персональные данные и не передаёт их третьим лицам, за исключением случаев,
              когда это требуется по закону или необходимо для работы Сайта (например, хостинг, почтовый сервис,
              CRM) — при условии соблюдения требований конфиденциальности.
            </p>
            <p>
              Срок хранения данных определяется целью обработки и требованиями законодательства. После достижения цели
              данные удаляются или обезличиваются, если иное не требуется по закону.
            </p>

            <h2>6. Защита данных</h2>
            <p>
              Оператор принимает разумные организационные и технические меры для защиты данных от утраты,
              несанкционированного доступа, изменения или раскрытия. Конкретный перечень мер определяется
              внутренними документами и инфраструктурой Оператора.
            </p>

            <h2>7. Права пользователя</h2>
            <p>Вы можете запросить уточнение, обновление или удаление своих данных, а также отозвать согласие, написав на:</p>
            <p><a className="link-underline" href={`mailto:${site.email}`}>{site.email}</a></p>

            <h2>8. Контакты оператора</h2>
            <p>
              {legal.companyName}<br />
              Адрес: {legal.address}<br />
              Email: <a className="link-underline" href={`mailto:${legal.email}`}>{legal.email}</a>
            </p>
          </div>
        </div>
      </section>
      <style>{styles}</style>
    </>
  );
}

const styles = `
  .legal-layout { display:grid; gap:32px; max-width: 1120px; }
  .legal-notice { padding:24px; border:1px solid rgba(255,79,46,0.25); background:#fbf3f0; max-width:760px; }
  .legal-notice-label { font-size:11px; letter-spacing:0.12em; text-transform:uppercase; color:var(--signal); margin-bottom:10px; display:block; }
  .legal-notice p:last-child { line-height:1.75; color:var(--ink); }
  .legal-content { max-width:820px; }
  .legal-meta { font-size:12px; letter-spacing:0.06em; text-transform:uppercase; color:var(--muted-light); margin-bottom:24px; }
  .legal-content h2 { font-size:clamp(1.4rem,2.5vw,2rem); margin-top:40px; margin-bottom:16px; line-height:1.15; }
  .legal-content p { margin-bottom:16px; line-height:1.8; color:#333a40; font-size:16px; }
  .legal-content ul { margin:0 0 16px; padding-left:20px; color:#333a40; line-height:1.8; font-size:16px; }
  .legal-content li { margin-bottom:8px; list-style:disc; }
  .legal-content a { color:var(--ink); }
`;
