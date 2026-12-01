// The courses a role learns, in one place: where each keeps its progress,
// its lessons and its folder. Home and the review quiz both read this list;
// which role each course belongs to comes from ROLE_COURSES (shared/role.js).
import { PROGRESS_KEY } from '../agent-lifecycle/js/engine/progress.js';
import { LESSONS } from '../agent-lifecycle/js/lessons/index.js';
import { SOP_LESSONS } from '../sop-library/lessons/index.js';
import { SOP_PROGRESS_KEY } from '../sop-library/ui.js';
import { SME_LESSONS } from '../sme/lessons/index.js';
import { SME_PROGRESS_KEY } from '../sme/ui.js';
import { SL_LESSONS } from '../sme-lifecycle/lessons/index.js';
import { SL_PROGRESS_KEY } from '../sme-lifecycle/ui.js';
import { SS_LESSONS } from '../sme-sop/lessons/index.js';
import { SS_PROGRESS_KEY } from '../sme-sop/ui.js';
import { TL_LESSONS } from '../tl/lessons/index.js';
import { TL_PROGRESS_KEY } from '../tl/ui.js';
import { TS_LESSONS } from '../tl-support/lessons/index.js';
import { TS_PROGRESS_KEY } from '../tl-support/ui.js';
import { AGENT_LESSONS } from '../agent/lessons/index.js';
import { AGENT_PROGRESS_KEY } from '../agent/ui.js';
import { AC_LESSONS } from '../agent-career/lessons/index.js';
import { AC_PROGRESS_KEY } from '../agent-career/ui.js';
import { AS_LESSONS } from '../agent-sop/lessons/index.js';
import { AM_LESSONS } from '../am/lessons/index.js';
import { AM_PROGRESS_KEY } from '../am/ui.js';
import { AS_PROGRESS_KEY } from '../agent-sop/ui.js';
import { AMS_LESSONS } from '../am-sop/lessons/index.js';
import { AMS_PROGRESS_KEY } from '../am-sop/ui.js';
import { OM_LESSONS } from '../om/lessons/index.js';
import { OM_PROGRESS_KEY } from '../om/ui.js';
import { OMS_LESSONS } from '../om-sop/lessons/index.js';
import { OMS_PROGRESS_KEY } from '../om-sop/ui.js';
import { AML_LESSONS } from '../am-lifecycle/lessons/index.js';
import { AML_PROGRESS_KEY } from '../am-lifecycle/ui.js';
import { OML_LESSONS } from '../om-lifecycle/lessons/index.js';
import { OML_PROGRESS_KEY } from '../om-lifecycle/ui.js';

export const COURSE_INFO = {
  agent: { key: AGENT_PROGRESS_KEY, lessons: AGENT_LESSONS, dir: 'agent/' },
  'agent-career': { key: AC_PROGRESS_KEY, lessons: AC_LESSONS, dir: 'agent-career/' },
  'agent-sop': { key: AS_PROGRESS_KEY, lessons: AS_LESSONS, dir: 'agent-sop/' },
  am: { key: AM_PROGRESS_KEY, lessons: AM_LESSONS, dir: 'am/' },
  'am-lifecycle': { key: AML_PROGRESS_KEY, lessons: AML_LESSONS, dir: 'am-lifecycle/' },
  'am-sop': { key: AMS_PROGRESS_KEY, lessons: AMS_LESSONS, dir: 'am-sop/' },
  om: { key: OM_PROGRESS_KEY, lessons: OM_LESSONS, dir: 'om/' },
  'om-lifecycle': { key: OML_PROGRESS_KEY, lessons: OML_LESSONS, dir: 'om-lifecycle/' },
  'om-sop': { key: OMS_PROGRESS_KEY, lessons: OMS_LESSONS, dir: 'om-sop/' },
  tl: { key: TL_PROGRESS_KEY, lessons: TL_LESSONS, dir: 'tl/' },
  lifecycle: { key: PROGRESS_KEY, lessons: LESSONS, dir: 'agent-lifecycle/' },
  'tl-support': { key: TS_PROGRESS_KEY, lessons: TS_LESSONS, dir: 'tl-support/' },
  sop: { key: SOP_PROGRESS_KEY, lessons: SOP_LESSONS, dir: 'sop-library/' },
  sme: { key: SME_PROGRESS_KEY, lessons: SME_LESSONS, dir: 'sme/' },
  'sme-lifecycle': { key: SL_PROGRESS_KEY, lessons: SL_LESSONS, dir: 'sme-lifecycle/' },
  'sme-sop': { key: SS_PROGRESS_KEY, lessons: SS_LESSONS, dir: 'sme-sop/' },
};
