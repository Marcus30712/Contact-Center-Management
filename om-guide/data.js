// OM Situation Guide (2026-12-01): situations and where they lead. The Korean and English are
// the tables in docs/superpowers/specs/2026-12-01-am-om-guide-design.md;
// agent-lifecycle/tests/am-om-guide.test.js keeps them identical. The screen's
// other words are the team-lead guide's.
import { GUIDE_UI } from '../guide/data.js';

export const OM_GUIDE_UI = { ...GUIDE_UI, ...{
  "title": {
    "ko": "매니저 상황별 길잡이",
    "en": "OM Situation Guide"
  },
  "intro": {
    "ko": "지금 어떤 상황인가요? 누르면 먼저 볼 곳과 이어서 볼 곳을 알려 드립니다.",
    "en": "What's happening right now? Tap a situation to see where to look first and where to go next."
  }
} };

export const OM_GROUPS = [
  {
    "id": "start",
    "chip": {
      "ko": "새 자리",
      "en": "New role"
    },
    "heading": {
      "ko": "새 자리와 인수인계",
      "en": "Your new role and the handover"
    },
    "situations": [
      {
        "id": "o1",
        "text": {
          "ko": "이번 주부터 매니저가 됐다",
          "en": "You became a manager this week"
        },
        "first": {
          "title": {
            "ko": "매니저 첫걸음 레슨 1 · 첫 주: 프로젝트 전체를 책임지는 자리",
            "en": "OM First Steps lesson 1 · First Week: Owning the Whole Project"
          },
          "href": "../om/#firstweek-0"
        },
        "then": {
          "title": {
            "ko": "Codex 원페이저 ④ 매니저의 하루",
            "en": "Codex one-pager ④ An operations manager's day"
          },
          "href": "../codex/#daily-om"
        }
      },
      {
        "id": "o2",
        "text": {
          "ko": "전임 매니저에게서 프로젝트를 넘겨받는다",
          "en": "You are taking over the project from the previous manager"
        },
        "first": {
          "title": {
            "ko": "매니저 첫걸음 레슨 1 · 첫 주: 프로젝트 전체를 책임지는 자리",
            "en": "OM First Steps lesson 1 · First Week: Owning the Whole Project"
          },
          "href": "../om/#firstweek-0"
        },
        "then": {
          "title": {
            "ko": "매니저 첫걸음 레슨 4 · 계약·SLA·페널티",
            "en": "OM First Steps lesson 4 · Contract, SLA and Penalties"
          },
          "href": "../om/#contract-0"
        }
      },
      {
        "id": "o3",
        "text": {
          "ko": "부매니저 때 하던 일을 놓지 못하겠다",
          "en": "You can't let go of the work you did as an assistant manager"
        },
        "first": {
          "title": {
            "ko": "매니저 첫걸음 레슨 1 · 첫 주: 프로젝트 전체를 책임지는 자리",
            "en": "OM First Steps lesson 1 · First Week: Owning the Whole Project"
          },
          "href": "../om/#firstweek-0"
        },
        "then": {
          "title": {
            "ko": "매니저 첫걸음 레슨 8 · 부매니저·팀장 육성과 승계",
            "en": "OM First Steps lesson 8 · AM and Team Leader Development and Succession"
          },
          "href": "../om/#succession-0"
        }
      }
    ]
  },
  {
    "id": "money",
    "chip": {
      "ko": "손익·인력",
      "en": "P&L and staffing"
    },
    "heading": {
      "ko": "손익과 인력 계획",
      "en": "P&L and staffing plans"
    },
    "situations": [
      {
        "id": "o4",
        "text": {
          "ko": "지난달 이익이 계획보다 낮게 나왔다",
          "en": "Last month's profit came in below plan"
        },
        "first": {
          "title": {
            "ko": "매니저 첫걸음 레슨 2 · 손익(P&L) 읽기",
            "en": "OM First Steps lesson 2 · Reading the P&L"
          },
          "href": "../om/#pnl-0"
        },
        "then": {
          "title": {
            "ko": "매니저 SOP · 월간 손익 점검",
            "en": "OM SOP · Monthly P&L Check"
          },
          "href": "../om-sop/#pnl-0"
        }
      },
      {
        "id": "o5",
        "text": {
          "ko": "초과 근무 비용이 달마다 늘어난다",
          "en": "Overtime cost grows every month"
        },
        "first": {
          "title": {
            "ko": "매니저 SOP · 월간 손익 점검",
            "en": "OM SOP · Monthly P&L Check"
          },
          "href": "../om-sop/#pnl-0"
        },
        "then": {
          "title": {
            "ko": "매니저 첫걸음 레슨 2 · 손익(P&L) 읽기",
            "en": "OM First Steps lesson 2 · Reading the P&L"
          },
          "href": "../om/#pnl-0"
        }
      },
      {
        "id": "o6",
        "text": {
          "ko": "다음 분기에 문의가 늘 것 같다",
          "en": "Contacts look set to rise next quarter"
        },
        "first": {
          "title": {
            "ko": "매니저 첫걸음 레슨 3 · 인력 계획과 예산",
            "en": "OM First Steps lesson 3 · Staffing Plan and Budget"
          },
          "href": "../om/#staffing-0"
        },
        "then": {
          "title": {
            "ko": "매니저 SOP · 분기 인력·예산 계획",
            "en": "OM SOP · Quarterly Staffing and Budget Plan"
          },
          "href": "../om-sop/#staffing-0"
        }
      },
      {
        "id": "o7",
        "text": {
          "ko": "회사가 예산 때문에 인원을 줄이자고 한다",
          "en": "The company wants to cut headcount for budget reasons"
        },
        "first": {
          "title": {
            "ko": "매니저 SOP · 분기 인력·예산 계획",
            "en": "OM SOP · Quarterly Staffing and Budget Plan"
          },
          "href": "../om-sop/#staffing-0"
        },
        "then": {
          "title": {
            "ko": "인력 산정 실험실",
            "en": "Staffing Lab"
          },
          "href": "../staffing-calculator/"
        }
      }
    ]
  },
  {
    "id": "contract",
    "chip": {
      "ko": "계약·SLA",
      "en": "Contract and SLA"
    },
    "heading": {
      "ko": "계약과 SLA",
      "en": "The contract and the SLA"
    },
    "situations": [
      {
        "id": "o8",
        "text": {
          "ko": "이번 달 SLA를 놓칠 것 같다",
          "en": "You look likely to miss this month's SLA"
        },
        "first": {
          "title": {
            "ko": "매니저 첫걸음 레슨 4 · 계약·SLA·페널티",
            "en": "OM First Steps lesson 4 · Contract, SLA and Penalties"
          },
          "href": "../om/#contract-0"
        },
        "then": {
          "title": {
            "ko": "매니저 SOP · SLA 주간 점검과 위험 보고",
            "en": "OM SOP · Weekly SLA Check and Risk Report"
          },
          "href": "../om-sop/#sla-0"
        }
      },
      {
        "id": "o9",
        "text": {
          "ko": "고객사가 계약에 없는 일을 요청한다",
          "en": "The client asks for something that isn't in the contract"
        },
        "first": {
          "title": {
            "ko": "매니저 SOP · 계약 변경 요청",
            "en": "OM SOP · Contract Change Request"
          },
          "href": "../om-sop/#change-0"
        },
        "then": {
          "title": {
            "ko": "매니저 첫걸음 레슨 4 · 계약·SLA·페널티",
            "en": "OM First Steps lesson 4 · Contract, SLA and Penalties"
          },
          "href": "../om/#contract-0"
        }
      },
      {
        "id": "o10",
        "text": {
          "ko": "고객사 시스템 장애로 응대를 못 했다",
          "en": "A client system outage stopped you handling contacts"
        },
        "first": {
          "title": {
            "ko": "매니저 SOP · SLA 주간 점검과 위험 보고",
            "en": "OM SOP · Weekly SLA Check and Risk Report"
          },
          "href": "../om-sop/#sla-0"
        },
        "then": {
          "title": {
            "ko": "매니저 첫걸음 레슨 4 · 계약·SLA·페널티",
            "en": "OM First Steps lesson 4 · Contract, SLA and Penalties"
          },
          "href": "../om/#contract-0"
        }
      }
    ]
  },
  {
    "id": "client",
    "chip": {
      "ko": "리뷰·위기",
      "en": "Reviews and crises"
    },
    "heading": {
      "ko": "비즈니스 리뷰와 위기",
      "en": "Business reviews and crises"
    },
    "situations": [
      {
        "id": "o11",
        "text": {
          "ko": "비즈니스 리뷰를 처음 직접 발표한다",
          "en": "You are presenting a business review yourself for the first time"
        },
        "first": {
          "title": {
            "ko": "매니저 첫걸음 레슨 5 · 비즈니스 리뷰 발표",
            "en": "OM First Steps lesson 5 · Presenting the Business Review"
          },
          "href": "../om/#review-0"
        },
        "then": {
          "title": {
            "ko": "매니저 SOP · 비즈니스 리뷰 운영",
            "en": "OM SOP · Running the Business Review"
          },
          "href": "../om-sop/#review-0"
        }
      },
      {
        "id": "o12",
        "text": {
          "ko": "리뷰에서 나쁜 숫자를 보여야 한다",
          "en": "You have to show a bad number in the review"
        },
        "first": {
          "title": {
            "ko": "매니저 SOP · 비즈니스 리뷰 운영",
            "en": "OM SOP · Running the Business Review"
          },
          "href": "../om-sop/#review-0"
        },
        "then": {
          "title": {
            "ko": "매니저 첫걸음 레슨 5 · 비즈니스 리뷰 발표",
            "en": "OM First Steps lesson 5 · Presenting the Business Review"
          },
          "href": "../om/#review-0"
        }
      },
      {
        "id": "o13",
        "text": {
          "ko": "문의가 갑자기 몰리는데 원인을 모른다",
          "en": "Contacts are surging and you don't know why"
        },
        "first": {
          "title": {
            "ko": "매니저 첫걸음 레슨 6 · 위기 관리와 고객사 보고",
            "en": "OM First Steps lesson 6 · Crisis Management and Client Reporting"
          },
          "href": "../om/#crisis-0"
        },
        "then": {
          "title": {
            "ko": "매니저 SOP · 위기 대응 지휘와 고객사 보고",
            "en": "OM SOP · Leading a Crisis Response and Client Reporting"
          },
          "href": "../om-sop/#crisis-0"
        }
      },
      {
        "id": "o14",
        "text": {
          "ko": "위기가 끝나 고객사에 결과를 보고해야 한다",
          "en": "The crisis is over and you owe the client a final report"
        },
        "first": {
          "title": {
            "ko": "매니저 SOP · 위기 대응 지휘와 고객사 보고",
            "en": "OM SOP · Leading a Crisis Response and Client Reporting"
          },
          "href": "../om-sop/#crisis-0"
        },
        "then": {
          "title": {
            "ko": "매니저 첫걸음 레슨 6 · 위기 관리와 고객사 보고",
            "en": "OM First Steps lesson 6 · Crisis Management and Client Reporting"
          },
          "href": "../om/#crisis-0"
        }
      }
    ]
  },
  {
    "id": "people",
    "chip": {
      "ko": "부서·사람",
      "en": "Departments and people"
    },
    "heading": {
      "ko": "다른 부서와 사람 기르기",
      "en": "Other departments and developing people"
    },
    "situations": [
      {
        "id": "o15",
        "text": {
          "ko": "채용과 교육 일정이 운영과 맞지 않는다",
          "en": "Hiring and training dates don't fit what operations needs"
        },
        "first": {
          "title": {
            "ko": "매니저 첫걸음 레슨 7 · 유관부서장과 협업",
            "en": "OM First Steps lesson 7 · Working with Other Department Heads"
          },
          "href": "../om/#departments-0"
        },
        "then": {
          "title": {
            "ko": "매니저 SOP · 유관부서 정기 미팅",
            "en": "OM SOP · Regular Department Meeting"
          },
          "href": "../om-sop/#departments-0"
        }
      },
      {
        "id": "o16",
        "text": {
          "ko": "결정이 모두 나에게 몰린다",
          "en": "Every decision lands on you"
        },
        "first": {
          "title": {
            "ko": "매니저 첫걸음 레슨 8 · 부매니저·팀장 육성과 승계",
            "en": "OM First Steps lesson 8 · AM and Team Leader Development and Succession"
          },
          "href": "../om/#succession-0"
        },
        "then": {
          "title": {
            "ko": "매니저 SOP · 리더 1:1과 승계 점검",
            "en": "OM SOP · Leader 1:1s and Succession Check"
          },
          "href": "../om-sop/#succession-0"
        }
      }
    ]
  },
  {
    "id": "stages",
    "chip": {
      "ko": "프로젝트 단계",
      "en": "Stages of a project"
    },
    "heading": {
      "ko": "프로젝트의 단계",
      "en": "A project, stage by stage"
    },
    "situations": [
      {
        "id": "o17",
        "text": {
          "ko": "새 프로젝트를 계약부터 맡게 됐다",
          "en": "You are taking on a new project from the contract onward"
        },
        "first": {
          "title": {
            "ko": "프로젝트 라이프사이클 레슨 1 · 인수와 킥오프",
            "en": "Project Lifecycle lesson 1 · Takeover and Kickoff"
          },
          "href": "../om-lifecycle/#kickoff-0"
        },
        "then": {
          "title": {
            "ko": "프로젝트 라이프사이클 레슨 2 · 론칭 준비",
            "en": "Project Lifecycle lesson 2 · Launch Preparation"
          },
          "href": "../om-lifecycle/#prepare-0"
        }
      },
      {
        "id": "o18",
        "text": {
          "ko": "론칭 날까지 준비가 끝나지 않을 것 같다",
          "en": "It looks like you won't be ready by launch day"
        },
        "first": {
          "title": {
            "ko": "프로젝트 라이프사이클 레슨 2 · 론칭 준비",
            "en": "Project Lifecycle lesson 2 · Launch Preparation"
          },
          "href": "../om-lifecycle/#prepare-0"
        },
        "then": {
          "title": {
            "ko": "프로젝트 라이프사이클 레슨 3 · 론칭과 초기 집중 관리",
            "en": "Project Lifecycle lesson 3 · Launch and Hypercare"
          },
          "href": "../om-lifecycle/#launch-0"
        }
      },
      {
        "id": "o19",
        "text": {
          "ko": "론칭이 끝났는데도 매일 현장에 붙어 있다",
          "en": "Launch is over, but you are still on the floor every day"
        },
        "first": {
          "title": {
            "ko": "프로젝트 라이프사이클 레슨 4 · 안정화와 정상 운영",
            "en": "Project Lifecycle lesson 4 · Stabilization and Steady State"
          },
          "href": "../om-lifecycle/#steady-0"
        },
        "then": {
          "title": {
            "ko": "매니저 SOP · 월간 손익 점검",
            "en": "OM SOP · Monthly P&L Check"
          },
          "href": "../om-sop/#pnl-0"
        }
      },
      {
        "id": "o20",
        "text": {
          "ko": "계약 만료가 몇 달 앞으로 다가왔다",
          "en": "The contract expires in a few months"
        },
        "first": {
          "title": {
            "ko": "프로젝트 라이프사이클 레슨 6 · 재계약 또는 종료",
            "en": "Project Lifecycle lesson 6 · Renewal or Close"
          },
          "href": "../om-lifecycle/#renew-0"
        },
        "then": {
          "title": {
            "ko": "매니저 SOP · 비즈니스 리뷰 운영",
            "en": "OM SOP · Running the Business Review"
          },
          "href": "../om-sop/#review-0"
        }
      }
    ]
  }
];
