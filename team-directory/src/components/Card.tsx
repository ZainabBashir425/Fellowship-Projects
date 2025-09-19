import React from "react";
import type { User } from "../data/users";
import { Star } from "lucide-react";

interface CardProps {
  user: User;
  onToggleFavorite: (id: number) => void;
}

const Card: React.FC<CardProps> = ({ user, onToggleFavorite }) => {
  return (
    <div className="flex flex-col items-center border border-blue-200 bg-white p-4 rounded-lg shadow relative">
      <img src={user.avatar} alt={user.name} className="w-16 h-16 rounded-full" />
      <h2 className="mt-2 font-bold text-blue-600">{user.name}</h2>
      <p className="text-blue-500">{user.role}</p>
      <p className="text-sm text-blue-400">{user.email}</p>
      <button
        onClick={() => onToggleFavorite(user.id)}
        className="absolute top-4 right-4"
      >
        <Star
          className={`w-5 h-5 ${
            user.favorite ? "text-blue-400 fill-blue-500" : "text-blue-400"
          }`}
        />
      </button>
    </div>
  );
};

export default Card;
