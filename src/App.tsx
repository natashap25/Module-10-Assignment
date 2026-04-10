import React from "react";

type Issue = {
  id: number;
  status: string;
  priority: "High" | "Medium" | "Low";
  owner: string;
  created: Date;
  effort: number;
  completionDate?: Date;
  title: string;
};

function formatIssueDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

type IssueRowProps = {
  issue: Issue;
};

class IssueRow extends React.Component<IssueRowProps> {
  render() {
    const { issue } = this.props;
    return (
      <tr>
        <td>{issue.id}</td>
        <td>{issue.status}</td>
        <td>{issue.priority}</td>
        <td>{issue.owner}</td>
        <td>{formatIssueDate(issue.created)}</td>
        <td>{issue.effort}</td>
        <td>
          {issue.completionDate
            ? formatIssueDate(issue.completionDate)
            : ""}
        </td>
        <td>{issue.title}</td>
      </tr>
    );
  }
}

type IssueTableProps = {
  issues: Issue[];
};

class IssueTable extends React.Component<IssueTableProps> {
  render() {
    const issueRows = this.props.issues.map((issue) => (
      <IssueRow key={issue.id} issue={issue} />
    ));
    const borderedStyle: React.CSSProperties = {
      border: "1px solid silver",
      padding: 6,
    };
    const th = (label: string) => (
      <th style={borderedStyle}>{label}</th>
    );
    return (
      <table style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            {th("Id")}
            {th("Status")}
            {th("Priority")}
            {th("Owner")}
            {th("Created")}
            {th("Effort")}
            {th("Completion Date")}
            {th("Title")}
          </tr>
        </thead>
        <tbody>{issueRows}</tbody>
      </table>
    );
  }
}

class IssueFilter extends React.Component {
  render() {
    return <div></div>;
  }
}

class IssueAdd extends React.Component {
  render() {
    return <div>This is a placeholder for an Issue Add entry form.</div>;
  }
}

const issues: Issue[] = [
  {
    id: 1,
    status: "Open",
    priority: "High",
    owner: "Ravan",
    created: new Date("2016-08-15"),
    effort: 5,
    title: "Error in console when clicking Add",
  },
  {
    id: 2,
    status: "Assigned",
    priority: "Medium",
    owner: "Eddie",
    created: new Date("2016-08-16"),
    effort: 14,
    completionDate: new Date("2016-08-30"),
    title: "Missing bottom border on panel",
  },
  {
    id: 3,
    status: "New",
    priority: "Low",
    owner: "Natasha Patel",
    created: new Date("2026-04-03"),
    effort: 8,
    completionDate: undefined,
    title: "Dropdown loses focus after selecting first item",
  },
];

type IssueListProps = {
  issues: Issue[];
};

class IssueList extends React.Component<IssueListProps> {
  render() {
    const { issues } = this.props;
    return (
      <>
        <IssueFilter />
        <hr />
        <p>Total Issues: {issues.length}</p>
        <IssueTable issues={issues} />
      </>
    );
  }
}

class App extends React.Component {
  render() {
    return (
      <>
        <IssueList issues={issues} />
        <IssueAdd />
      </>
    );
  }
}

export default App;
