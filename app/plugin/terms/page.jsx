import PluginPage, { ContactLink, EffectiveDate } from '../plugin-page';
import styles from '../plugin.module.css';

export const metadata = {
  title: '이용약관 | 평어담 ChatGPT 플러그인',
  description: '성인 교사용 평어담 ChatGPT 플러그인의 지원 범위와 이용 원칙입니다.',
};

export default function TermsPage() {
  return (
    <PluginPage
      page="terms"
      intro="이 약관은 윤섭 김이 제공하는 성인 교사용 평어담 ChatGPT 플러그인의 이용에 적용됩니다."
    >
      <section>
        <h2>이용 대상과 지원 범위</h2>
        <p>
          평어담은 성인 교사가 평가계획에서 평가 항목을 확인하고, 실제 교육활동에 맞는 ‘매우 잘함’
          평어 후보를 작성·검토하고, 승인한 문장을 교과별로 조합하도록 지원합니다.
          파일 실행 도구가 제공되는 환경에서는 작업 JSON 및 조합 결과 XLSX를 내려받을 수 있습니다.
        </p>
      </section>
      <section>
        <h2>자료 이용 권한과 학생 정보 보호</h2>
        <p>
          입력하거나 첨부할 자료를 이용하고 ChatGPT에 제공할 권한이 있는지 먼저 확인해 주세요.
          학교와 소속 기관의 자료 관리 지침을 지키고, 학생 이름, 학번 등 학생을 식별할 수 있는 정보는
          입력하지 마세요. 첨부 전 본문과 파일명에 포함된 식별정보를 삭제하거나 가려 주세요.
        </p>
      </section>
      <section>
        <h2>교사의 검토와 승인</h2>
        <p>
          생성된 문장은 교사가 검토할 초안입니다. 실제 교육활동과 평가 기준에 맞는지 확인하고,
          사실과 다르거나 부족한 부분을 수정한 뒤 승인한 문장만 사용해 주세요.
          평가와 기록에 반영할 최종 문장은 교사가 판단합니다.
        </p>
      </section>
      <section>
        <h2>문의</h2>
        <p>이용약관과 플러그인 이용에 관해 궁금한 점은 아래 이메일로 보내 주세요.</p>
        <p><ContactLink subject="평어담 플러그인 이용약관 문의" /></p>
      </section>
      <p className={styles.date}>시행일 <EffectiveDate /></p>
    </PluginPage>
  );
}
