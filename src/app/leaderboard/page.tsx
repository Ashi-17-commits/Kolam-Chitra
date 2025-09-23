import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Crown, Medal, Trophy } from "lucide-react";

// Mock data - replace with real data from Firestore
const leaderboardData = [
  { rank: 1, name: 'Anika Sharma', score: 12580, avatar: 'https://picsum.photos/seed/a042581f4e29026704d/150/150' },
  { rank: 2, name: 'Rohan Mehta', score: 11230, avatar: 'https://picsum.photos/seed/a042581f4e29026704e/150/150' },
  { rank: 3, name: 'Priya Patel', score: 10560, avatar: 'https://picsum.photos/seed/a042581f4e29026704f/150/150' },
  { rank: 4, name: 'Siddharth Rao', score: 9870, avatar: 'https://picsum.photos/seed/a042581f4e29026704a/150/150' },
  { rank: 5, name: 'Mira Desai', score: 9500, avatar: 'https://picsum.photos/seed/a042581f4e29026704b/150/150' },
];

const RankIcon = ({ rank }: { rank: number }) => {
  if (rank === 1) return <Crown className="w-6 h-6 text-yellow-500" />;
  if (rank === 2) return <Medal className="w-6 h-6 text-slate-400" />;
  if (rank === 3) return <Trophy className="w-6 h-6 text-orange-400" />;
  return <span className="text-muted-foreground font-semibold">{rank}</span>;
};


export default function LeaderboardPage() {
  return (
    <div className="container py-12 md:py-24">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl font-headline">
          Kolam Masters
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg leading-8 text-muted-foreground">
          See who has perfected the art of Kolam drawing. Rise through the ranks by honing your skills on the practice canvas.
        </p>
      </div>

      <div className="max-w-3xl mx-auto bg-card p-4 sm:p-6 rounded-lg shadow-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[80px] text-center">Rank</TableHead>
              <TableHead>User</TableHead>
              <TableHead className="text-right">Score</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {leaderboardData.map((user) => (
              <TableRow key={user.rank} className="hover:bg-muted/50">
                <TableCell className="text-center">
                    <div className="flex justify-center items-center h-full">
                        <RankIcon rank={user.rank} />
                    </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-4">
                    <Avatar>
                      <AvatarImage src={user.avatar} alt={user.name} />
                      <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span className="font-medium">{user.name}</span>
                  </div>
                </TableCell>
                <TableCell className="text-right font-mono">{user.score.toLocaleString()}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
