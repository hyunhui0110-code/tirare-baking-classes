// 예약 문의 폼: /api/inquiry 로 보내고 결과를 폼 아래에 보여 준다.
(function () {
  const form = document.getElementById('inquiry-form');
  const status = document.getElementById('form-status');
  if (!form) return;

  const show = (text, kind) => {
    status.textContent = text;
    status.className = 'form-status' + (kind ? ' is-' + kind : '');
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = form.elements;
    const data = {
      name: f.name.value.trim(),
      contact: f.contact.value.trim(),
      people: Number(f.people.value),
      consent: f.consent.checked, // "on"이 아니라 true/false로 보낸다
      website: f.website.value,
    };
    if (!data.name) { show('이름을 적어 주세요.', 'error'); f.name.focus(); return; }
    if (!data.contact) { show('연락처를 적어 주세요.', 'error'); f.contact.focus(); return; }
    if (!data.consent) { show('개인정보 수집·이용에 동의해 주세요.', 'error'); f.consent.focus(); return; }

    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    show('보내는 중이에요…');
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || '보내지 못했어요. 잠시 뒤 다시 시도해 주세요.');
      form.reset();
      show('예약 문의가 접수됐어요. 확인 후 연락드릴게요.', 'ok');
    } catch (err) {
      show(err.message || '보내지 못했어요. 잠시 뒤 다시 시도해 주세요.', 'error');
    } finally {
      button.disabled = false;
    }
  });
})();
