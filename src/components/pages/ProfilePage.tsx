import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { ChevronRight, HelpCircle, Bell, Lock, User, Users, FileQuestion } from "lucide-react";

const menuItems = {
  "Account settings": [
    { icon: User, label: "Personal Information" },
    { icon: Lock, label: "Password amd security" },
    { icon: Bell, label: "Notification Preferences" },
  ],
  "Community Settings": [
    { icon: Users, label: "Following List" },
  ],
  "Other": [
    { icon: FileQuestion, label: "FAQ" },
    { icon: HelpCircle, label: "Help Centre" },
  ],
};

export function ProfilePage() {
  return (
    <div className="bg-secondary/30">
      <div className="container mx-auto max-w-md p-4">
        <h1 className="text-2xl font-bold mb-4">Profile</h1>
        <Card className="p-4 flex items-center gap-4 mb-6">
          <Avatar className="h-16 w-16">
            <AvatarImage src="https://picsum.photos/seed/user/100/100" data-ai-hint="profile picture" />
            <AvatarFallback>N</AvatarFallback>
          </Avatar>
          <div>
            <h2 className="font-semibold text-lg">Niranjan</h2>
            <p className="text-muted-foreground text-sm">nier123@gmail.com</p>
          </div>
        </Card>

        {Object.entries(menuItems).map(([section, items]) => (
          <div key={section} className="mb-6">
            <h3 className="text-sm font-semibold text-muted-foreground px-4 mb-2">{section}</h3>
            <Card className="p-2">
              {items.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center justify-between p-3 hover:bg-accent rounded-lg cursor-pointer">
                  <div className="flex items-center gap-4">
                    <Icon className="h-5 w-5 text-muted-foreground" />
                    <span>{label}</span>
                  </div>
                  <ChevronRight className="h-5 w-5 text-muted-foreground" />
                </div>
              ))}
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}
