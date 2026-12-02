// AM Situation Guide (2026-12-01): situations and where they lead. The Korean and English are
// the tables in docs/superpowers/specs/2026-12-01-am-om-guide-design.md;
// agent-lifecycle/tests/am-om-guide.test.js keeps them identical. The screen's
// other words are the team-lead guide's.
import { GUIDE_UI } from '../guide/data.js';

export const AM_GUIDE_UI = { ...GUIDE_UI, ...{
  "title": {
    "ko": "부매니저 상황별 길잡이",
    "en": "AM Situation Guide"
  },
  "intro": {
    "ko": "지금 어떤 상황인가요? 누르면 먼저 볼 곳과 이어서 볼 곳을 알려 드립니다.",
    "en": "What's happening right now? Tap a situation to see where to look first and where to go next."
  }
} };

export const AM_GROUPS = [
  {
    "id": "start",
    "chip": {
      "ko": "새 자리",
      "en": "New role"
    },
    "heading": {
      "ko": "새 자리와 팀장들",
      "en": "Your new role and the Team Leaders"
    },
    "situations": [
      {
        "id": "b1",
        "text": {
          "ko": "이번 주부터 부매니저가 됐다",
          "en": "You became an assistant manager this week"
        },
        "first": {
          "title": {
            "ko": "부매니저 첫걸음 레슨 1 · 첫 주: 팀장들을 이끄는 자리",
            "en": "AM First Steps lesson 1 · First Week: Leading Team Leaders"
          },
          "href": "../am/#firstweek-0"
        },
        "then": {
          "title": {
            "ko": "Codex 원페이저 ④ 부매니저의 하루",
            "en": "Codex one-pager ④ An assistant manager's day"
          },
          "href": "../codex/#daily-am"
        }
      },
      {
        "id": "b2",
        "text": {
          "ko": "어제까지 동료였던 팀장이 이제 나에게 보고한다",
          "en": "A Team Leader who was your peer until yesterday now reports to you"
        },
        "first": {
          "title": {
            "ko": "부매니저 첫걸음 레슨 1 · 첫 주: 팀장들을 이끄는 자리",
            "en": "AM First Steps lesson 1 · First Week: Leading Team Leaders"
          },
          "href": "../am/#firstweek-0"
        },
        "then": {
          "title": {
            "ko": "부매니저 첫걸음 레슨 2 · 여러 마켓 팀장 관리",
            "en": "AM First Steps lesson 2 · Managing Team Leaders Across Markets"
          },
          "href": "../am/#leaders-0"
        }
      },
      {
        "id": "b3",
        "text": {
          "ko": "매니저의 일과 내 일의 경계가 헷갈린다",
          "en": "You can't tell where the manager's work ends and yours begins"
        },
        "first": {
          "title": {
            "ko": "부매니저 첫걸음 레슨 1 · 첫 주: 팀장들을 이끄는 자리",
            "en": "AM First Steps lesson 1 · First Week: Leading Team Leaders"
          },
          "href": "../am/#firstweek-0"
        },
        "then": {
          "title": {
            "ko": "부매니저 첫걸음 레슨 7 · 매니저 부재 시 대행",
            "en": "AM First Steps lesson 7 · Covering for the Manager"
          },
          "href": "../am/#cover-0"
        }
      }
    ]
  },
  {
    "id": "leaders",
    "chip": {
      "ko": "팀장 관리",
      "en": "Team Leaders"
    },
    "heading": {
      "ko": "여러 마켓의 팀장 관리",
      "en": "Managing Team Leaders across markets"
    },
    "situations": [
      {
        "id": "b4",
        "text": {
          "ko": "한 마켓의 지표가 몇 주째 내려간다",
          "en": "One market's metrics have been slipping for weeks"
        },
        "first": {
          "title": {
            "ko": "부매니저 첫걸음 레슨 2 · 여러 마켓 팀장 관리",
            "en": "AM First Steps lesson 2 · Managing Team Leaders Across Markets"
          },
          "href": "../am/#leaders-0"
        },
        "then": {
          "title": {
            "ko": "부매니저 SOP · 팀장 주간 성과 미팅",
            "en": "AM SOP · Weekly Team Leader Performance Meeting"
          },
          "href": "../am-sop/#weekly-0"
        }
      },
      {
        "id": "b5",
        "text": {
          "ko": "주간 미팅이 끝나도 아무도 움직이지 않는다",
          "en": "The weekly meeting ends and nobody acts"
        },
        "first": {
          "title": {
            "ko": "부매니저 SOP · 팀장 주간 성과 미팅",
            "en": "AM SOP · Weekly Team Leader Performance Meeting"
          },
          "href": "../am-sop/#weekly-0"
        },
        "then": {
          "title": {
            "ko": "부매니저 첫걸음 레슨 2 · 여러 마켓 팀장 관리",
            "en": "AM First Steps lesson 2 · Managing Team Leaders Across Markets"
          },
          "href": "../am/#leaders-0"
        }
      },
      {
        "id": "b6",
        "text": {
          "ko": "신임 팀장이 보고를 자주 늦거나 빠뜨린다",
          "en": "A new Team Leader often reports late or leaves things out"
        },
        "first": {
          "title": {
            "ko": "부매니저 첫걸음 레슨 8 · 신임 팀장 멘토링과 다음 자리 준비",
            "en": "AM First Steps lesson 8 · Mentoring New Team Leaders and Getting Ready for What's Next"
          },
          "href": "../am/#mentoring-0"
        },
        "then": {
          "title": {
            "ko": "부매니저 SOP · 팀장 주간 성과 미팅",
            "en": "AM SOP · Weekly Team Leader Performance Meeting"
          },
          "href": "../am-sop/#weekly-0"
        }
      },
      {
        "id": "b7",
        "text": {
          "ko": "팀장이 휴가를 가는데 백업이 정해지지 않았다",
          "en": "A Team Leader is going on leave and no backup is set"
        },
        "first": {
          "title": {
            "ko": "부매니저 SOP · 팀장 휴가와 백업 지정",
            "en": "AM SOP · Team Leader Leave and Naming a Backup"
          },
          "href": "../am-sop/#backup-0"
        },
        "then": {
          "title": {
            "ko": "부매니저 SOP · 팀장 주간 성과 미팅",
            "en": "AM SOP · Weekly Team Leader Performance Meeting"
          },
          "href": "../am-sop/#weekly-0"
        }
      }
    ]
  },
  {
    "id": "flow",
    "chip": {
      "ko": "지침·에스컬레이션",
      "en": "Instructions and escalations"
    },
    "heading": {
      "ko": "지침 전달과 에스컬레이션",
      "en": "Passing on instructions and escalations"
    },
    "situations": [
      {
        "id": "b8",
        "text": {
          "ko": "고객사의 새 지침을 모든 마켓에 전해야 한다",
          "en": "You have to pass a new client instruction to every market"
        },
        "first": {
          "title": {
            "ko": "부매니저 SOP · 지침 전달과 확인 보고",
            "en": "AM SOP · Passing On Instructions and Reporting Back"
          },
          "href": "../am-sop/#instructions-0"
        },
        "then": {
          "title": {
            "ko": "부매니저 첫걸음 레슨 3 · 지침 전달과 확인",
            "en": "AM First Steps lesson 3 · Passing On and Confirming Instructions"
          },
          "href": "../am/#instructions-0"
        }
      },
      {
        "id": "b9",
        "text": {
          "ko": "지침이 상담사까지 전해졌는지 알 수 없다",
          "en": "You can't tell whether an instruction reached the agents"
        },
        "first": {
          "title": {
            "ko": "부매니저 첫걸음 레슨 3 · 지침 전달과 확인",
            "en": "AM First Steps lesson 3 · Passing On and Confirming Instructions"
          },
          "href": "../am/#instructions-0"
        },
        "then": {
          "title": {
            "ko": "부매니저 SOP · 지침 전달과 확인 보고",
            "en": "AM SOP · Passing On Instructions and Reporting Back"
          },
          "href": "../am-sop/#instructions-0"
        }
      },
      {
        "id": "b10",
        "text": {
          "ko": "팀장의 에스컬레이션 보고를 고객사에 나가기 전에 점검해야 한다",
          "en": "You have to check a Team Leader's escalation report before it goes to the client"
        },
        "first": {
          "title": {
            "ko": "부매니저 SOP · 에스컬레이션 보고 점검",
            "en": "AM SOP · Checking Escalation Reports"
          },
          "href": "../am-sop/#escalation-0"
        },
        "then": {
          "title": {
            "ko": "부매니저 첫걸음 레슨 4 · 에스컬레이션 보고 점검",
            "en": "AM First Steps lesson 4 · Checking Escalation Reports"
          },
          "href": "../am/#escalation-0"
        }
      },
      {
        "id": "b11",
        "text": {
          "ko": "같은 문제가 여러 마켓에서 되풀이된다",
          "en": "The same problem keeps coming back in several markets"
        },
        "first": {
          "title": {
            "ko": "부매니저 SOP · 리스크 관리 대장",
            "en": "AM SOP · The Risk Register"
          },
          "href": "../am-sop/#risk-0"
        },
        "then": {
          "title": {
            "ko": "부매니저 첫걸음 레슨 4 · 에스컬레이션 보고 점검",
            "en": "AM First Steps lesson 4 · Checking Escalation Reports"
          },
          "href": "../am/#escalation-0"
        }
      }
    ]
  },
  {
    "id": "client",
    "chip": {
      "ko": "리뷰·고객사",
      "en": "Reviews and the client"
    },
    "heading": {
      "ko": "비즈니스 리뷰와 고객사 요청",
      "en": "Business reviews and client requests"
    },
    "situations": [
      {
        "id": "b12",
        "text": {
          "ko": "다음 주 비즈니스 리뷰 자료를 준비해야 한다",
          "en": "You have to prepare next week's business review material"
        },
        "first": {
          "title": {
            "ko": "부매니저 SOP · 비즈니스 리뷰 자료 준비",
            "en": "AM SOP · Preparing Business Review Materials"
          },
          "href": "../am-sop/#review-0"
        },
        "then": {
          "title": {
            "ko": "부매니저 첫걸음 레슨 5 · 비즈니스 리뷰 자료와 숫자 준비",
            "en": "AM First Steps lesson 5 · Preparing Business Review Materials and Numbers"
          },
          "href": "../am/#review-0"
        }
      },
      {
        "id": "b13",
        "text": {
          "ko": "마켓마다 숫자의 기준이 달라 서로 맞지 않는다",
          "en": "Each market's numbers use a different basis and don't match"
        },
        "first": {
          "title": {
            "ko": "부매니저 첫걸음 레슨 5 · 비즈니스 리뷰 자료와 숫자 준비",
            "en": "AM First Steps lesson 5 · Preparing Business Review Materials and Numbers"
          },
          "href": "../am/#review-0"
        },
        "then": {
          "title": {
            "ko": "부매니저 SOP · 비즈니스 리뷰 자료 준비",
            "en": "AM SOP · Preparing Business Review Materials"
          },
          "href": "../am-sop/#review-0"
        }
      },
      {
        "id": "b14",
        "text": {
          "ko": "고객사가 급하게 자료를 요청했다",
          "en": "The client has asked for information in a hurry"
        },
        "first": {
          "title": {
            "ko": "부매니저 SOP · 고객사 요청 정보 취합",
            "en": "AM SOP · Gathering Information the Client Requests"
          },
          "href": "../am-sop/#requests-0"
        },
        "then": {
          "title": {
            "ko": "부매니저 첫걸음 레슨 6 · 고객사 요청 정보 취합",
            "en": "AM First Steps lesson 6 · Gathering Information the Client Requests"
          },
          "href": "../am/#requests-0"
        }
      }
    ]
  },
  {
    "id": "cover",
    "chip": {
      "ko": "대행·다음 자리",
      "en": "Cover and next role"
    },
    "heading": {
      "ko": "매니저 대행과 다음 자리",
      "en": "Covering for the manager and your next role"
    },
    "situations": [
      {
        "id": "b15",
        "text": {
          "ko": "매니저가 자리를 비워 내가 대행한다",
          "en": "The manager is away and you are covering"
        },
        "first": {
          "title": {
            "ko": "부매니저 SOP · 매니저 대행 인수인계",
            "en": "AM SOP · Covering for the Manager and Handing Back"
          },
          "href": "../am-sop/#cover-0"
        },
        "then": {
          "title": {
            "ko": "부매니저 첫걸음 레슨 7 · 매니저 부재 시 대행",
            "en": "AM First Steps lesson 7 · Covering for the Manager"
          },
          "href": "../am/#cover-0"
        }
      },
      {
        "id": "b16",
        "text": {
          "ko": "언젠가 매니저가 되고 싶다",
          "en": "You want to become a manager one day"
        },
        "first": {
          "title": {
            "ko": "부매니저 첫걸음 레슨 8 · 신임 팀장 멘토링과 다음 자리 준비",
            "en": "AM First Steps lesson 8 · Mentoring New Team Leaders and Getting Ready for What's Next"
          },
          "href": "../am/#mentoring-0"
        },
        "then": {
          "title": {
            "ko": "매니저 첫걸음 레슨 1 · 첫 주: 프로젝트 전체를 책임지는 자리",
            "en": "OM First Steps lesson 1 · First Week: Owning the Whole Project"
          },
          "href": "../om/#firstweek-0"
        }
      }
    ]
  },
  {
    "id": "stages",
    "chip": {
      "ko": "팀장의 단계",
      "en": "Stages of a Team Leader"
    },
    "heading": {
      "ko": "팀장 한 사람의 단계",
      "en": "One Team Leader, stage by stage"
    },
    "situations": [
      {
        "id": "b17",
        "text": {
          "ko": "팀장 자리가 비어 후보를 골라야 한다",
          "en": "A Team Leader seat is open and you have to pick a candidate"
        },
        "first": {
          "title": {
            "ko": "팀장 라이프사이클 레슨 1 · 선발",
            "en": "Team Leader Lifecycle lesson 1 · Selection"
          },
          "href": "../am-lifecycle/#select-0"
        },
        "then": {
          "title": {
            "ko": "팀장 라이프사이클 레슨 2 · 첫 석 달",
            "en": "Team Leader Lifecycle lesson 2 · The First Three Months"
          },
          "href": "../am-lifecycle/#ninety-0"
        }
      },
      {
        "id": "b18",
        "text": {
          "ko": "맡긴 뒤에도 팀장의 보고를 계속 고치게 된다",
          "en": "You handed it over, but you keep editing the Team Leader's reports"
        },
        "first": {
          "title": {
            "ko": "팀장 라이프사이클 레슨 3 · 홀로 서기",
            "en": "Team Leader Lifecycle lesson 3 · Standing Alone"
          },
          "href": "../am-lifecycle/#solo-0"
        },
        "then": {
          "title": {
            "ko": "부매니저 첫걸음 레슨 2 · 여러 마켓 팀장 관리",
            "en": "AM First Steps lesson 2 · Managing Team Leaders Across Markets"
          },
          "href": "../am/#leaders-0"
        }
      },
      {
        "id": "b19",
        "text": {
          "ko": "한 팀장의 팀에서 지표와 퇴사가 함께 나빠진다",
          "en": "On one Team Leader's team, metrics and resignations are getting worse together"
        },
        "first": {
          "title": {
            "ko": "팀장 라이프사이클 레슨 4 · 성과 관리",
            "en": "Team Leader Lifecycle lesson 4 · Performance Management"
          },
          "href": "../am-lifecycle/#performance-0"
        },
        "then": {
          "title": {
            "ko": "부매니저 SOP · 팀장 주간 성과 미팅",
            "en": "AM SOP · Weekly Team Leader Performance Meeting"
          },
          "href": "../am-sop/#weekly-0"
        }
      },
      {
        "id": "b20",
        "text": {
          "ko": "잘하던 팀장이 요즘 매주가 비슷하다고 한다",
          "en": "A strong Team Leader says every week feels the same"
        },
        "first": {
          "title": {
            "ko": "팀장 라이프사이클 레슨 5 · 성장",
            "en": "Team Leader Lifecycle lesson 5 · Growth"
          },
          "href": "../am-lifecycle/#growth-0"
        },
        "then": {
          "title": {
            "ko": "팀장 라이프사이클 레슨 6 · 다음 자리",
            "en": "Team Leader Lifecycle lesson 6 · The Next Role"
          },
          "href": "../am-lifecycle/#next-0"
        }
      }
    ]
  }
];
