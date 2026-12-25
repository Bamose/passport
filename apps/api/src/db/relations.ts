import { relations } from "drizzle-orm/relations";
import { usersInPhotoCheck, trustStoreVersionsInPhotoCheck, userRolesInPhotoCheck, devicesInPhotoCheck, modelVersionsInPhotoCheck, policyVersionsInPhotoCheck, checksInPhotoCheck, specimensInPhotoCheck, checkResultsInPhotoCheck, officerDecisionsInPhotoCheck, auditEventsInPhotoCheck, auditCheckpointsInPhotoCheck, kiosksInPhotoCheck } from "./schema";

export const trustStoreVersionsInPhotoCheckRelations = relations(trustStoreVersionsInPhotoCheck, ({one, many}) => ({
	usersInPhotoCheck: one(usersInPhotoCheck, {
		fields: [trustStoreVersionsInPhotoCheck.approvedBy],
		references: [usersInPhotoCheck.id]
	}),
	checksInPhotoChecks: many(checksInPhotoCheck),
}));

export const usersInPhotoCheckRelations = relations(usersInPhotoCheck, ({many}) => ({
	trustStoreVersionsInPhotoChecks: many(trustStoreVersionsInPhotoCheck),
	userRolesInPhotoChecks_userId: many(userRolesInPhotoCheck, {
		relationName: "userRolesInPhotoCheck_userId_usersInPhotoCheck_id"
	}),
	userRolesInPhotoChecks_grantedBy: many(userRolesInPhotoCheck, {
		relationName: "userRolesInPhotoCheck_grantedBy_usersInPhotoCheck_id"
	}),
	devicesInPhotoChecks: many(devicesInPhotoCheck),
	modelVersionsInPhotoChecks: many(modelVersionsInPhotoCheck),
	policyVersionsInPhotoChecks: many(policyVersionsInPhotoCheck),
	checksInPhotoChecks: many(checksInPhotoCheck),
	officerDecisionsInPhotoChecks: many(officerDecisionsInPhotoCheck),
	auditEventsInPhotoChecks: many(auditEventsInPhotoCheck),
}));

export const userRolesInPhotoCheckRelations = relations(userRolesInPhotoCheck, ({one}) => ({
	usersInPhotoCheck_userId: one(usersInPhotoCheck, {
		fields: [userRolesInPhotoCheck.userId],
		references: [usersInPhotoCheck.id],
		relationName: "userRolesInPhotoCheck_userId_usersInPhotoCheck_id"
	}),
	usersInPhotoCheck_grantedBy: one(usersInPhotoCheck, {
		fields: [userRolesInPhotoCheck.grantedBy],
		references: [usersInPhotoCheck.id],
		relationName: "userRolesInPhotoCheck_grantedBy_usersInPhotoCheck_id"
	}),
}));

export const devicesInPhotoCheckRelations = relations(devicesInPhotoCheck, ({one, many}) => ({
	usersInPhotoCheck: one(usersInPhotoCheck, {
		fields: [devicesInPhotoCheck.enrolledBy],
		references: [usersInPhotoCheck.id]
	}),
	checksInPhotoChecks: many(checksInPhotoCheck),
	auditEventsInPhotoChecks: many(auditEventsInPhotoCheck),
	auditCheckpointsInPhotoChecks: many(auditCheckpointsInPhotoCheck),
	kiosksInPhotoChecks: many(kiosksInPhotoCheck),
}));

export const modelVersionsInPhotoCheckRelations = relations(modelVersionsInPhotoCheck, ({one, many}) => ({
	usersInPhotoCheck: one(usersInPhotoCheck, {
		fields: [modelVersionsInPhotoCheck.approvedBy],
		references: [usersInPhotoCheck.id]
	}),
	checkResultsInPhotoChecks: many(checkResultsInPhotoCheck),
}));

export const policyVersionsInPhotoCheckRelations = relations(policyVersionsInPhotoCheck, ({one, many}) => ({
	usersInPhotoCheck: one(usersInPhotoCheck, {
		fields: [policyVersionsInPhotoCheck.approvedBy],
		references: [usersInPhotoCheck.id]
	}),
	checksInPhotoChecks: many(checksInPhotoCheck),
}));

export const checksInPhotoCheckRelations = relations(checksInPhotoCheck, ({one, many}) => ({
	devicesInPhotoCheck: one(devicesInPhotoCheck, {
		fields: [checksInPhotoCheck.deviceId],
		references: [devicesInPhotoCheck.id]
	}),
	usersInPhotoCheck: one(usersInPhotoCheck, {
		fields: [checksInPhotoCheck.operatorId],
		references: [usersInPhotoCheck.id]
	}),
	specimensInPhotoCheck: one(specimensInPhotoCheck, {
		fields: [checksInPhotoCheck.specimenId],
		references: [specimensInPhotoCheck.id]
	}),
	policyVersionsInPhotoCheck: one(policyVersionsInPhotoCheck, {
		fields: [checksInPhotoCheck.policyVersionId],
		references: [policyVersionsInPhotoCheck.id]
	}),
	trustStoreVersionsInPhotoCheck: one(trustStoreVersionsInPhotoCheck, {
		fields: [checksInPhotoCheck.trustStoreVersionId],
		references: [trustStoreVersionsInPhotoCheck.id]
	}),
	checkResultsInPhotoChecks: many(checkResultsInPhotoCheck),
	officerDecisionsInPhotoChecks: many(officerDecisionsInPhotoCheck),
	auditEventsInPhotoChecks: many(auditEventsInPhotoCheck),
}));

export const specimensInPhotoCheckRelations = relations(specimensInPhotoCheck, ({many}) => ({
	checksInPhotoChecks: many(checksInPhotoCheck),
}));

export const checkResultsInPhotoCheckRelations = relations(checkResultsInPhotoCheck, ({one}) => ({
	checksInPhotoCheck: one(checksInPhotoCheck, {
		fields: [checkResultsInPhotoCheck.checkId],
		references: [checksInPhotoCheck.id]
	}),
	modelVersionsInPhotoCheck: one(modelVersionsInPhotoCheck, {
		fields: [checkResultsInPhotoCheck.modelVersionId],
		references: [modelVersionsInPhotoCheck.id]
	}),
}));

export const officerDecisionsInPhotoCheckRelations = relations(officerDecisionsInPhotoCheck, ({one}) => ({
	checksInPhotoCheck: one(checksInPhotoCheck, {
		fields: [officerDecisionsInPhotoCheck.checkId],
		references: [checksInPhotoCheck.id]
	}),
	usersInPhotoCheck: one(usersInPhotoCheck, {
		fields: [officerDecisionsInPhotoCheck.officerId],
		references: [usersInPhotoCheck.id]
	}),
}));

export const auditEventsInPhotoCheckRelations = relations(auditEventsInPhotoCheck, ({one, many}) => ({
	devicesInPhotoCheck: one(devicesInPhotoCheck, {
		fields: [auditEventsInPhotoCheck.deviceId],
		references: [devicesInPhotoCheck.id]
	}),
	usersInPhotoCheck: one(usersInPhotoCheck, {
		fields: [auditEventsInPhotoCheck.actorId],
		references: [usersInPhotoCheck.id]
	}),
	checksInPhotoCheck: one(checksInPhotoCheck, {
		fields: [auditEventsInPhotoCheck.checkId],
		references: [checksInPhotoCheck.id]
	}),
	auditCheckpointsInPhotoChecks: many(auditCheckpointsInPhotoCheck),
}));

export const auditCheckpointsInPhotoCheckRelations = relations(auditCheckpointsInPhotoCheck, ({one}) => ({
	devicesInPhotoCheck: one(devicesInPhotoCheck, {
		fields: [auditCheckpointsInPhotoCheck.deviceId],
		references: [devicesInPhotoCheck.id]
	}),
	auditEventsInPhotoCheck: one(auditEventsInPhotoCheck, {
		fields: [auditCheckpointsInPhotoCheck.deviceId],
		references: [auditEventsInPhotoCheck.deviceId]
	}),
}));

export const kiosksInPhotoCheckRelations = relations(kiosksInPhotoCheck, ({one}) => ({
	devicesInPhotoCheck: one(devicesInPhotoCheck, {
		fields: [kiosksInPhotoCheck.deviceId],
		references: [devicesInPhotoCheck.id]
	}),
}));