import { useState } from "react";
import css from "./App.module.css";
import CafeInfo from "../CafeInfo/CafeInfo";
import VoteOptions from "../VoteOptions/VoteOptions";
import VoteStats from "../VoteStats/VoteStats";
import Notification from "../Notification/Notification";
import type { Votes, VoteType } from "../../types/votes";

export default function App() {
  const [votes, setVotes] = useState<Votes>({
    good: 0,
    neutral: 0,
    bad: 0,
  });

  const getTotalVotes = () =>
    Object.values(votes).reduce((acc, value) => acc + value, 0);
  const getPositiveRate = () =>
    getTotalVotes() ? Math.round((votes.good / getTotalVotes()) * 100) : 0;

  const handleVote = (type: VoteType) => {
    setVotes({ ...votes, [type]: votes[type] + 1 });
  };
  const resetVotes = () => {
    setVotes({ good: 0, neutral: 0, bad: 0 });
  };

  return (
    <div className={css.app}>
      <CafeInfo />
      <VoteOptions
        onVote={handleVote}
        onReset={resetVotes}
        canReset={getTotalVotes() === 0 ? false : true}
      />
      {getTotalVotes() === 0 ? (
        <Notification />
      ) : (
        <VoteStats
          votes={votes}
          totalVotes={getTotalVotes()}
          positiveRate={getPositiveRate()}
        />
      )}
    </div>
  );
}
