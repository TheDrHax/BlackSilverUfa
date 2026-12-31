import React, { useState } from 'react';
import { Toast, Button } from 'react-bootstrap';
import Persist from '../../utils/persist';

const STORAGE_NAME = 'new-year-toast';

const FACTS = [
  <>
    Если интересно, вот несколько крупных событий в жизни архива в 2026 году 🙂
  </>,
  <>
    Наконец-то вышла GTA 6! Однако на YouTube на записи накидали более 250 заявок Content
    ID, из-за чего пришлось делать десятки перезаливов. Это прохождение по количеству проблем
    даже обошло старые стримы с музыкальным донатом! 💩
  </>,
  <>
    Зато я научил бота бороться с заявками Content ID на YouTube. Теперь он часто сам решает
    вопросы с блокировками, когда это возможно, и к утру запись обычно уже доступна для просмотра 👀
  </>,
  <>
    Из-за проблем с интернетом стримы часто падали. Больше 60 стримов были повреждены, и для
    них я писал <a href="https://github.com/TheDrHax/BlackSilverUfa/blob/master/src/scripts/source_cuts.py">скрипты</a>,
    чтобы таймкоды не съехали. А 12 ещё и пришлось склеивать вручную. Но в итоге теперь всё доступно на YouTube 🔥
  </>,
  <>
    Twitch ограничил качество видео во многих регионах, и Артур начал стримить в 1440p HEVC.
    Для сайта это не подходило, поэтому я записывал в двух форматах сразу. Но это тоже легко
    удалось автоматизировать, просто трафика теперь уходит в 2.5 раза больше 👍
  </>,
  <>
    Зато Twitch обновил принцип работы VODов и мне удалось сильно упростить процесс
    записи стримов. Для этого был создан новый скрипт{' '}
    <a href="https://github.com/TheDrHax/Twitch-Utils#vod">twitch_utils vod</a> 👨‍💻
  </>,
  <>
    Также я продолжаю постепенно улучшать этот сайт. Например, улучшил поиск (новые
    фильтры и больше информации) и исправил много багов на странице с плеером. 📺
  </>,
  <>
    В общем, в этом году было много технических проблем, однако их все удалось решить.
    В том числе и благодаря <a href="/donate">вашей поддержке</a>! Всё же надеюсь, что
    в 2027 получится больше создавать, чем чинить 😁
  </>
];

function getNewYearPeriod(date) {
  const month = date.getMonth();
  const day = date.getDate();

  const inDecember = month === 11 && day >= 21;
  const inJanuary = month === 0 && day <= 7;

  if (!inDecember && !inJanuary) {
    return null;
  }

  const year = inDecember ? date.getFullYear() : date.getFullYear() - 1;

  return {
    year: year,
    message: inDecember ? `С наступающим ${year+1} годом!` : `С Новым ${year+1} годом!`,
  };
}

export default function NewYearToast() {
  const now = new Date();
  const period = getNewYearPeriod(now);

  const data = Persist.load(STORAGE_NAME, {
    closed: false,
    year: 0,
  });

  const [closed, setClosed] = useState(data.closed);
  const [factIndex, setFactIndex] = useState(0);

  const prevFact = () => setFactIndex((i) => (i - 1 + FACTS.length) % FACTS.length);
  const nextFact = () => setFactIndex((i) => (i + 1) % FACTS.length);

  if (!period) {
    return null;
  }

  const close = () => {
    Persist.save(
      STORAGE_NAME,
      {},
      { ...data, closed: true, year: period.year },
      ['closed', 'year'],
    );
    setClosed(true);
  };

  const show = !closed && data.year !== period.year;

  return (
    <Toast onClose={close} show={show} animation={false}>
      <Toast.Header>🎄 {period.message}</Toast.Header>
      <Toast.Body>
        <div>{FACTS[factIndex]}</div>
        <div className="d-flex align-items-center justify-content-between gap-2 mt-3">
          <Button size="sm" variant="outline-secondary" onClick={prevFact}>‹</Button>
          <span>
            {FACTS.map((fact, i) => (
              <span
                key={fact.id}
                role="button"
                tabIndex={0}
                aria-label={`Факт ${i + 1}`}
                onClick={() => setFactIndex(i)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setFactIndex(i);
                }}
                style={{
                  display: 'inline-block',
                  width: 8,
                  height: 8,
                  margin: '0 2px',
                  borderRadius: '50%',
                  cursor: 'pointer',
                  background: i === factIndex ? '#000' : '#ccc',
                }}
              />
            ))}
          </span>
          <Button size="sm" variant="outline-secondary" onClick={nextFact}>›</Button>
        </div>
      </Toast.Body>
    </Toast>
  );
}
