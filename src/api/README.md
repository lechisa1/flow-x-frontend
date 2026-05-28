# API Service Layer

A professional service-based API integration layer for the FlowX frontend.

## Structure

```
src/api/
├── client.ts                 # Axios instance with interceptors
├── index.ts                  # Main exports
├── dashboardService.ts         # Dashboard-specific services
├── services/                 # Service modules (one per backend module)
│   ├── index.ts
│   ├── auth.service.ts       # Authentication & user management
│   ├── tasks.service.ts      # Task CRUD operations
│   ├── organization.service.ts
│   ├── roles.service.ts
│   ├── permissions.service.ts
│   ├── priorities.service.ts
│   ├── resources.service.ts
│   └── communication.service.ts
└── types/                    # TypeScript interfaces
    ├── index.ts
    ├── user.types.ts
    ├── task.types.ts
    ├── organization.types.ts
    ├── role.types.ts
    ├── permission.types.ts
    ├── priority.types.ts
    ├── resource.types.ts
    └── communication.types.ts
```

## Usage

```typescript
// Import services
import { tasksService, usersService, organizationService } from '@/api/services';

// Use services
const tasks = await tasksService.getAll({ status: 'in_progress' });
const user = await usersService.getById('user-123');
const orgTree = await organizationService.getTree();
```

## Available Services

### authService
- `login(credentials)` - User login
- `register(data)` - User registration
- `logout()` - User logout
- `getProfile()` - Get current user profile
- `updateProfile(data)` - Update profile

### usersService
- `getAll(query)` - Get paginated users
- `getById(id)` - Get user by ID
- `create(data)` - Create user
- `update(id, data)` - Update user
- `delete(id)` - Delete user

### tasksService
- `getAll(filter)` - Get tasks with filters
- `getById(id)` - Get task by ID
- `create(data)` - Create task
- `update(id, data)` - Update task
- `delete(id)` - Delete task
- `assignUsers(id, userIds)` - Assign users to task

### organizationService
- `createNode(data)` - Create org node
- `getAllNodes(params)` - Get all nodes
- `getTree(options)` - Get org tree
- `updateNode(id, data)` - Update node
- `deleteNode(id)` - Delete node

### rolesService
- `getAll(query)` - Get all roles
- `getById(id)` - Get role by ID
- `create(data)` - Create role
- `update(id, data)` - Update role
- `delete(id)` - Delete role

### permissionsService
- `getAll(query)` - Get all permissions
- `getGrouped()` - Get permissions grouped by resource
- `getByResource(resource)` - Get permissions by resource

### prioritiesService
- `getAll(params)` - Get all priorities
- `getDefault()` - Get default priorities
- `create(data)` - Create priority
- `update(id, data)` - Update priority
- `delete(id)` - Delete priority

### resourcesService
- `getAll(filter)` - Get resources
- `getById(id)` - Get resource by ID
- `create(data, file)` - Create resource
- `update(id, data)` - Update resource
- `delete(id)` - Delete resource
- `toggleFavorite(id)` - Toggle favorite

### conversationsService
- `getAll(pagination)` - Get all conversations
- `getById(id)` - Get conversation by ID
- `getMessages(conversationId, pagination)` - Get messages
- `sendMessage(conversationId, data, files)` - Send message
- `addParticipants(conversationId, data)` - Add participants

## Benefits

1. **Type Safety** - All API calls are fully typed
2. **Single Source of Truth** - Service definitions in one place
3. **Easy to Mock** - Services can be easily mocked for testing
4. **Better Error Handling** - Centralized error handling via interceptors
5. **Auto Token Management** - JWT tokens automatically attached to requests