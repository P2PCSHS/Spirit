from datetime import datetime, timezone

from sqlalchemy.orm import Mapped, mapped_column

import extensions


class Points(extensions.db.Model):
    id: Mapped[int] = mapped_column(primary_key=True)
    points: Mapped[int] = mapped_column()

    def to_dict(self):
        return {
            "id": self.id,
            "points": self.points,
        }
