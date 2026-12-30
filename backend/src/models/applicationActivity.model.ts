import mongoose, { Document, Schema, Types} from "mongoose";

import type {
  ApplicationStatus,
} from "./jobApplication.model";

export interface IApplicationActivity extends Document {
  user: Types.ObjectId;
  application: Types.ObjectId;
  previousStatus?: ApplicationStatus;
  newStatus: ApplicationStatus;
  createdAt: Date;
  updatedAt: Date;
}

const applicationActivitySchema =
  new Schema<IApplicationActivity>(
    {
      user: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },

      application: {
        type: Schema.Types.ObjectId,
        ref: "JobApplication",
        required: true,
      },

      previousStatus: {
        type: String,
        enum: [
          "Saved",
          "Applied",
          "Interview",
          "Offer",
          "Rejected",
          "Withdrawn",
        ],
      },

      newStatus: {
        type: String,
        enum: [
          "Saved",
          "Applied",
          "Interview",
          "Offer",
          "Rejected",
          "Withdrawn",
        ],
        required: true,
      },
    },
    {
      timestamps: true,
    }
  );

// Index for retrieving an application's history
applicationActivitySchema.index({
  user: 1,
  application: 1,
  createdAt: -1,
});

const ApplicationActivity =
  mongoose.model<IApplicationActivity>(
    "ApplicationActivity",
    applicationActivitySchema
  );

export default ApplicationActivity;