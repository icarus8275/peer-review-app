// Peer Review Rubric Configuration
export const RUBRIC_CATEGORIES = [
  {
    id: 'team_meetings',
    name: 'Contributes to Team Meetings',
    maxPoints: 4,
    levels: [
      {
        score: 4,
        label: 'Capstone',
        description: 'Helps the team move forward by articulating the merits of alternative ideas or proposals.'
      },
      {
        score: 3,
        label: 'Milestone',
        description: 'Offers alternative solutions or courses of action that build on the ideas of others.'
      },
      {
        score: 2,
        label: 'Milestone',
        description: 'Offers new suggestions to advance the work of the group.'
      },
      {
        score: 1,
        label: 'Benchmark',
        description: 'Shares ideas but does not advance the work of the group.'
      }
    ]
  },
  {
    id: 'facilitates_contributions',
    name: 'Facilitates the Contributions of Team Members',
    maxPoints: 4,
    levels: [
      {
        score: 4,
        label: 'Capstone',
        description: 'Engages team members in ways that facilitate their contributions to meetings by both constructively building upon or synthesizing the contributions of others as well as noticing when someone is not participating and inviting them to engage.'
      },
      {
        score: 3,
        label: 'Milestone',
        description: 'Engages team members in ways that facilitate their contributions to meetings by constructively building upon or synthesizing the contributions of others.'
      },
      {
        score: 2,
        label: 'Milestone',
        description: 'Engages team members in ways that facilitate their contributions to meetings by restating the views of other team members and/or asking questions for clarification.'
      },
      {
        score: 1,
        label: 'Benchmark',
        description: 'Engages team members by taking turns and listening to others without interrupting.'
      }
    ]
  },
  {
    id: 'individual_contributions',
    name: 'Individual Contributions Outside of Team Meetings',
    maxPoints: 4,
    levels: [
      {
        score: 4,
        label: 'Capstone',
        description: 'Completes all assigned tasks by deadline; work accomplished is thorough, comprehensive, and advances the project. Proactively helps other team members complete their assigned tasks to a similar level of excellence.'
      },
      {
        score: 3,
        label: 'Milestone',
        description: 'Completes all assigned tasks by deadline; work accomplished is thorough, comprehensive, and advances the project.'
      },
      {
        score: 2,
        label: 'Milestone',
        description: 'Completes all assigned tasks by deadline; work accomplished advances the project.'
      },
      {
        score: 1,
        label: 'Benchmark',
        description: 'Completes all assigned tasks by deadline.'
      }
    ]
  },
  {
    id: 'team_climate',
    name: 'Fosters Constructive Team Climate',
    maxPoints: 4,
    levels: [
      {
        score: 4,
        label: 'Capstone',
        description: 'Supports a constructive team climate by doing all of the following: Treats team members respectfully, uses positive communication, motivates teammates, and provides assistance and encouragement.'
      },
      {
        score: 3,
        label: 'Milestone',
        description: 'Supports a constructive team climate by doing any three of the following: Treats team members respectfully, uses positive communication, motivates teammates, and provides assistance and encouragement.'
      },
      {
        score: 2,
        label: 'Milestone',
        description: 'Supports a constructive team climate by doing any two of the following: Treats team members respectfully, uses positive communication, motivates teammates, and provides assistance and encouragement.'
      },
      {
        score: 1,
        label: 'Benchmark',
        description: 'Supports a constructive team climate by doing any one of the following: Treats team members respectfully, uses positive communication, motivates teammates, and provides assistance and encouragement.'
      }
    ]
  },
  {
    id: 'responds_to_conflict',
    name: 'Responds to Conflict',
    maxPoints: 4,
    levels: [
      {
        score: 4,
        label: 'Capstone',
        description: 'Addresses destructive conflict directly and constructively, helping to manage/resolve it in a way that strengthens overall team cohesiveness and future effectiveness.'
      },
      {
        score: 3,
        label: 'Milestone',
        description: 'Identifies and acknowledges conflict and stays engaged with it.'
      },
      {
        score: 2,
        label: 'Milestone',
        description: 'Redirecting focus toward common ground, toward task at hand (away from conflict).'
      },
      {
        score: 1,
        label: 'Benchmark',
        description: 'Passively accepts alternate viewpoints/ideas/opinions.'
      }
    ]
  }
];

export const MAX_TOTAL_SCORE = 20;

