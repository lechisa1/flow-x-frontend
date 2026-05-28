export { authService, usersService } from './services/auth.service';
export { tasksService, taskTypesService, crossNodeRequestsService } from './services/tasks.service';
export { organizationService, positionsService } from './services/organization.service';
export { rolesService } from './services/roles.service';
export { permissionsService } from './services/permissions.service';
export { prioritiesService } from './services/priorities.service';
export { resourcesService, commentsService, reviewsService, categoriesService } from './services/resources.service';
export { conversationsService, messagesService, chatRequestsService, blockingService } from './services/communication.service';

export interface SendMessagePayload {
  text: string;
  contactId: string;
  replyToId?: string;
}