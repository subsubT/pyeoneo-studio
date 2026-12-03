import PluginPage, { ContactLink, EffectiveDate } from '../plugin-page';
import styles from '../plugin.module.css';

export const metadata = {
  title: '개인정보처리방침 | 평어담 ChatGPT 플러그인',
  description: '평어담 플러그인의 ChatGPT 작업 자료 처리, 파일 저장 및 지원 문의 정보 처리 방침입니다.',
};

export default function PrivacyPage() {
  return (
    <PluginPage
      page="privacy"
      intro="이 방침은 성인 교사용 평어담 ChatGPT 플러그인과 플러그인 지원 문의에 적용됩니다."
    >
      <section>
        <h2>ChatGPT에 입력하거나 첨부한 자료</h2>
        <p>
          플러그인은 ChatGPT 대화에서 입력한 교육활동 내용과 첨부한 평가계획(PDF 또는 읽을 수 있는 HWP),
          복원용 작업 JSON을 사용합니다. 평가계획을 검토하고, 교사가 확인한 실제 활동을 바탕으로
          평어 후보를 작성·검토하고, 승인된 문장을 조합하는 데 이 자료를 사용합니다.
          문장 생성은 현재 ChatGPT 대화의 모델에서 이루어집니다.
        </p>
        <p>
          이 플러그인에는 운영자에게 작업 자료를 전송하는 전용 MCP 앱이나 별도 작업 서버·계정 저장소가
          연결되어 있지 않습니다. 운영자는 플러그인을 통해 사용자의 대화나 첨부 자료를 직접 수집하지 않습니다.
          학생 이름, 학번 등 학생을 식별할 수 있는 정보는 입력하거나 첨부하지 마세요.
        </p>
        <p>
          ChatGPT의 대화와 파일은 OpenAI의 정책 및 계정·워크스페이스 설정에 따라 관리됩니다.
          보관·삭제 및 데이터 설정은 아래 도움말에서 확인할 수 있습니다.
        </p>
        <ul className={styles.references}>
          <li><a href="https://help.openai.com/en/articles/7730893">OpenAI 도움말 — ChatGPT 데이터 제어</a></li>
          <li><a href="https://help.openai.com/en/articles/8983778">OpenAI 도움말 — ChatGPT 대화 및 파일 보관</a></li>
        </ul>
      </section>
      <section>
        <h2>작업 파일 다운로드와 Google Drive 저장</h2>
        <p>
          파일 실행 도구를 사용할 수 있는 환경에서는 작업 상태를 JSON으로 다운로드하고, 승인된 평어
          조합을 XLSX로 내려받을 수 있습니다. 저장한 JSON을 새 대화에 첨부하면 작업을 복원할 수 있습니다.
          JSON에는 출처 파일명, 실제 쪽 번호, 원문 발췌와 작업 내용이 포함될 수 있습니다.
          내려받은 파일과 별도로 보관한 원본은 사용자가 관리합니다.
        </p>
        <p>
          Google Drive가 연결되어 있고 사용자가 저장을 요청한 경우에만, 해당 커넥터를 통해 연결된
          Google Drive에 요청한 작업 파일을 저장합니다. 저장한 파일의 공유, 보관 및 삭제는 사용자의
          Drive 계정 또는 소속 조직 설정에서 관리합니다.
        </p>
      </section>
      <section>
        <h2>안내 페이지 호스팅</h2>
        <p>
          지원·문의, 개인정보처리방침, 이용약관은 Vercel에서 호스팅하는 공개 정적 페이지입니다.
          이 페이지에는 작업 자료를 업로드하거나 문의를 접수하는 양식이 없습니다.
          문의 링크는 사용자의 메일 앱을 열어 줍니다.
        </p>
      </section>
      <section>
        <h2>문의 이메일의 이용과 파기</h2>
        <p>
          운영자 윤섭 김은 보내는 사람의 이메일 주소와 문의 본문을 문의 확인, 답변, 오류 대응에 사용합니다.
          문의 메일은 접수일로부터 1년간 보관합니다. 보관 기간이 지나면 해당 메일을 받은 편지함과
          보관함에서 삭제한 뒤 휴지통에서도 영구 삭제합니다.
        </p>
      </section>
      <section>
        <h2>열람·정정·삭제 요청</h2>
        <p>
          운영자가 보관한 문의 정보의 열람·정정·삭제는 이메일로 요청할 수 있습니다. 문의에 사용한 주소에서
          요청 유형과 기존 문의를 확인할 수 있는 날짜 또는 제목을 알려 주세요. 학생 개인정보는 보내지 마세요.
        </p>
        <p><ContactLink subject="평어담 개인정보 열람·정정·삭제 요청" /></p>
      </section>
      <p className={styles.date}>시행일 <EffectiveDate /></p>
    </PluginPage>
  );
}
