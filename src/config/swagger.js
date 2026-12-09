const swaggerDocument = {
  openapi: '3.0.0',
  info: {
    title: 'Alumni Tracking System API',
    version: '1.0.0',
    description: 'Comprehensive API documentation for the Alumni Tracking System backend, built with Node.js and Express following MVC architecture.',
    contact: {
      name: 'Alumni Tracking System Team'
    }
  },
  servers: [
    {
      url: '/',
      description: 'Current Deployment Server (Auto-Detected)'
    },
    ...(process.env.APP_URL || process.env.BASE_URL || process.env.RENDER_EXTERNAL_URL
      ? [{
          url: (process.env.APP_URL || process.env.BASE_URL || process.env.RENDER_EXTERNAL_URL).replace(/\/+$/, ''),
          description: 'Configured Public Server (APP_URL)'
        }]
      : [])
  ],
  tags: [
    {
      name: 'System',
      description: 'System health checks and uptime status'
    },
    {
      name: 'API Users',
      description: 'RESTful API user management via ApiUserController (.../api/users)'
    },
    {
      name: 'Web Users',
      description: 'Web / Application user management via UserController (.../users)'
    },
    {
      name: 'API Announcements',
      description: 'RESTful API announcement management via ApiAnnouncementController (.../api/announcements)'
    },
    {
      name: 'Web Announcements',
      description: 'Web / Application announcement management via AnnouncementController (.../announcements)'
    },
    {
      name: 'API Job Postings',
      description: 'RESTful API career opportunity management via ApiJobPostingController (.../api/job-postings)'
    },
    {
      name: 'Web Job Postings',
      description: 'Web / Application career opportunity management via JobPostingController (.../job-postings)'
    },
    {
      name: 'API Applications',
      description: 'RESTful API job application management via ApiApplicationController (.../api/applications)'
    },
    {
      name: 'Web Applications',
      description: 'Web / Application job application management via ApplicationController (.../applications)'
    },
    {
      name: 'Authentication API',
      description: 'RESTful API user registration & authentication via ApiAuthController (.../api/auth)'
    },
    {
      name: 'Authentication Web',
      description: 'Web registration and sign-in views via AuthController (/register, /login)'
    },
    {
      name: 'Administration',
      description: 'Role-protected administrative control center and user role assignment (.../admin, /api/users/:id/role)'
    },
    {
      name: 'User Profile & Settings',
      description: 'Authenticated user profile, networking preferences, and account settings (.../profile, /dashboard, /api/profile)'
    },
    {
      name: 'Whiteboard Routes',
      description: 'Introductory classroom routes and endpoints'
    }
  ],
  paths: {
    '/admin': {
      get: {
        tags: ['Administration'],
        summary: 'Protected admin control center',
        description: 'Enforces requireAdmin RBAC guard. Serves system statistics and user role management controls.',
        responses: {
          '200': { description: 'Admin dashboard rendered successfully' },
          '401': { description: 'Authentication required' },
          '403': { description: 'Forbidden: Insufficient privileges (non-admin)' }
        }
      }
    },
    '/api/users/{id}/role': {
      patch: {
        tags: ['Administration'],
        summary: 'Assign role to user (Admin only)',
        description: 'Updates a target user role. Demoting the last remaining administrator is rejected by invariant protection.',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'integer' },
            description: 'Numeric user ID'
          }
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['role'],
                properties: {
                  role: {
                    type: 'string',
                    enum: ['admin', 'alumni', 'student', 'faculty', 'guest'],
                    example: 'faculty'
                  }
                }
              }
            }
          }
        },
        responses: {
          '200': { description: 'User role updated successfully' },
          '400': { description: 'Invalid role enum' },
          '401': { description: 'Authentication required' },
          '403': { description: 'Forbidden: Admin access only' },
          '404': { description: 'Target user not found' },
          '422': { description: 'Unprocessable Entity: Cannot demote the last active administrator' }
        }
      }
    },
    '/api/users/{id}/status': {
      patch: {
        tags: ['Administration'],
        summary: 'Assign status to user (Admin only)',
        description: 'Updates a target user account status. Deactivating or suspending the last active administrator is rejected.',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'integer' },
            description: 'Numeric user ID'
          }
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['status'],
                properties: {
                  status: {
                    type: 'string',
                    enum: ['ACTIVE', 'INACTIVE', 'SUSPENDED'],
                    example: 'ACTIVE'
                  }
                }
              }
            }
          }
        },
        responses: {
          '200': { description: 'User status updated successfully' },
          '400': { description: 'Invalid status enum' },
          '401': { description: 'Authentication required' },
          '403': { description: 'Forbidden: Admin access only' },
          '404': { description: 'Target user not found' },
          '422': { description: 'Unprocessable Entity: Cannot deactivate the last active administrator' }
        }
      }
    },
    '/admin/users/{id}/edit': {
      get: {
        tags: ['Administration'],
        summary: 'Render user edit form view (Admin only)',
        description: 'Serves pre-filled Mintlify Aurora form view to edit user information and privileges.',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'integer' },
            description: 'Numeric user ID'
          }
        ],
        responses: {
          '200': { description: 'User edit form rendered successfully' },
          '401': { description: 'Authentication required' },
          '403': { description: 'Forbidden: Admin access only' },
          '404': { description: 'Target user not found' }
        }
      }
    },
    '/admin/users/{id}/update': {
      post: {
        tags: ['Administration'],
        summary: 'Submit user profile edits (Admin only)',
        description: 'Updates user details with protection against demoting or deactivating the last active administrator.',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'integer' },
            description: 'Numeric user ID'
          }
        ],
        responses: {
          '302': { description: 'User updated and redirected to admin panel' },
          '400': { description: 'Missing required fields' },
          '401': { description: 'Authentication required' },
          '403': { description: 'Forbidden: Admin access only' },
          '422': { description: 'Cannot demote or deactivate the last active administrator' }
        }
      }
    },
    '/admin/users/{id}/delete': {
      post: {
        tags: ['Administration'],
        summary: 'Delete user record (Admin only)',
        description: 'Permanently removes a user record from the system. Strictly enforces invariant preventing deletion of the last remaining active administrator.',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'integer' },
            description: 'Numeric user ID'
          }
        ],
        responses: {
          '302': { description: 'User deleted and redirected to admin panel' },
          '401': { description: 'Authentication required' },
          '403': { description: 'Forbidden: Admin access only' },
          '404': { description: 'Target user not found' },
          '422': { description: 'Cannot delete the last active administrator' }
        }
      }
    },
    '/profile': {
      get: {
        tags: ['User Profile & Settings'],
        summary: 'Render authenticated user profile dashboard',
        description: 'Serves the Mintlify Aurora profile dashboard with personal details, networking preferences, and security forms.',
        responses: {
          '200': { description: 'Profile HTML dashboard rendered successfully' },
          '302': { description: 'Redirected to /login if unauthenticated' }
        }
      },
      post: {
        tags: ['User Profile & Settings'],
        summary: 'Update personal profile details (Web)',
        description: 'Updates full name, department, graduation year, company, current role, location, LinkedIn, and bio.',
        responses: {
          '302': { description: 'Redirected with success confirmation' },
          '400': { description: 'Validation error: Name or email missing' },
          '409': { description: 'Email conflict with another user' }
        }
      }
    },
    '/dashboard': {
      get: {
        tags: ['User Profile & Settings'],
        summary: 'User profile dashboard (alias for /profile)',
        description: 'Alias route that renders the authenticated profile dashboard.',
        responses: {
          '200': { description: 'Profile dashboard view' },
          '302': { description: 'Redirect to /login' }
        }
      }
    },
    '/profile/preferences': {
      post: {
        tags: ['User Profile & Settings'],
        summary: 'Update networking and mentorship preferences (Web)',
        description: 'Updates openToMentor, openToWork, directory visibility, and preferred contact channel.',
        responses: {
          '302': { description: 'Preferences updated successfully' }
        }
      }
    },
    '/profile/password': {
      post: {
        tags: ['User Profile & Settings'],
        summary: 'Update account password (Web)',
        description: 'Verifies current password and updates with new bcrypt hashed password.',
        responses: {
          '302': { description: 'Password updated successfully' },
          '400': { description: 'Password length or confirmation mismatch' },
          '401': { description: 'Current password incorrect' }
        }
      }
    },
    '/api/profile': {
      get: {
        tags: ['User Profile & Settings'],
        summary: 'Retrieve authenticated user profile (REST API)',
        description: 'Returns the sanitized profile of the current logged-in user.',
        responses: {
          '200': { description: 'User profile object' },
          '401': { description: 'Authentication required' }
        }
      },
      put: {
        tags: ['User Profile & Settings'],
        summary: 'Update authenticated user profile (REST API)',
        description: 'Updates profile details and preferences for the logged-in user.',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  name: { type: 'string' },
                  email: { type: 'string' },
                  department: { type: 'string' },
                  graduationYear: { type: 'integer' },
                  company: { type: 'string' },
                  currentRole: { type: 'string' },
                  location: { type: 'string' },
                  linkedinUrl: { type: 'string' },
                  bio: { type: 'string' },
                  openToMentor: { type: 'boolean' },
                  openToWork: { type: 'boolean' },
                  profileVisibility: { type: 'string', enum: ['public', 'alumni_only', 'private'] },
                  preferredContact: { type: 'string', enum: ['email', 'linkedin', 'platform'] }
                }
              }
            }
          }
        },
        responses: {
          '200': { description: 'Profile updated successfully' },
          '401': { description: 'Authentication required' },
          '409': { description: 'Email already in use' }
        }
      }
    },
    '/api/profile/password': {
      put: {
        tags: ['User Profile & Settings'],
        summary: 'Change account password (REST API)',
        description: 'Updates password after verifying existing password.',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['currentPassword', 'newPassword'],
                properties: {
                  currentPassword: { type: 'string' },
                  newPassword: { type: 'string', minLength: 8 },
                  confirmPassword: { type: 'string' }
                }
              }
            }
          }
        },
        responses: {
          '200': { description: 'Password changed successfully' },
          '400': { description: 'Validation error' },
          '401': { description: 'Current password incorrect' }
        }
      }
    },
    '/register': {
      get: {
        tags: ['Authentication Web'],
        summary: 'Render user registration page',
        description: 'Serves the Mintlify Aurora-styled account registration view with real-time validation.',
        responses: {
          '200': {
            description: 'Registration HTML view rendered successfully',
            content: { 'text/html': {} }
          }
        }
      },
      post: {
        tags: ['Authentication Web'],
        summary: 'Submit user registration form',
        description: 'Validates input, hashes password with bcrypt, assigns non-admin role (alumni or student), and creates user.',
        requestBody: {
          required: true,
          content: {
            'application/x-www-form-urlencoded': {
              schema: {
                type: 'object',
                required: ['name', 'email', 'password', 'department', 'graduationYear'],
                properties: {
                  name: { type: 'string', example: 'Jane Doe' },
                  email: { type: 'string', format: 'email', example: 'jane.doe@alumni.edu' },
                  password: { type: 'string', format: 'password', example: 'SecurePass123!' },
                  department: { type: 'string', example: 'Computer Science' },
                  graduationYear: { type: 'integer', example: 2024 },
                  currentRole: { type: 'string', example: 'Software Engineer' },
                  company: { type: 'string', example: 'Tech Corp' },
                  linkedinUrl: { type: 'string', format: 'uri', example: 'https://linkedin.com/in/janedoe' }
                }
              }
            }
          }
        },
        responses: {
          '201': { description: 'User registered successfully and confirmation view displayed' },
          '400': { description: 'Validation failed or duplicate email address' }
        }
      }
    },
    '/api/auth/register': {
      post: {
        tags: ['Authentication API'],
        summary: 'Register new user account (JSON API)',
        description: 'Creates a new user record with bcrypt password hashing and default non-admin role.',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['name', 'email', 'password', 'department', 'graduationYear'],
                properties: {
                  name: { type: 'string', example: 'Jane Doe' },
                  email: { type: 'string', format: 'email', example: 'jane.doe@alumni.edu' },
                  password: { type: 'string', format: 'password', example: 'SecurePass123!' },
                  department: { type: 'string', example: 'Computer Science' },
                  graduationYear: { type: 'integer', example: 2024 },
                  currentRole: { type: 'string', example: 'Software Engineer' },
                  company: { type: 'string', example: 'Tech Corp' },
                  linkedinUrl: { type: 'string', format: 'uri', example: 'https://linkedin.com/in/janedoe' }
                }
              }
            }
          }
        },
        responses: {
          '201': { description: 'Account created successfully' },
          '400': { description: 'Validation failed' },
          '409': { description: 'Email already registered' }
        }
      }
    },
    '/api/auth/login': {
      post: {
        tags: ['Authentication API'],
        summary: 'Authenticate user credentials',
        description: 'Verifies email and password using bcrypt comparison and returns session token.',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['email', 'password'],
                properties: {
                  email: { type: 'string', format: 'email', example: 'jane.doe@alumni.edu' },
                  password: { type: 'string', format: 'password', example: 'SecurePass123!' }
                }
              }
            }
          }
        },
        responses: {
          '200': { description: 'Authentication successful with session token' },
          '400': { description: 'Missing email or password' },
          '401': { description: 'Invalid email or password' }
        }
      }
    },
    '/api/auth/logout': {
      post: {
        tags: ['Authentication API'],
        summary: 'Invalidate API session token',
        description: 'Revokes active session token and clears session cookie.',
        responses: {
          '200': { description: 'Logged out successfully' }
        }
      }
    },
    '/api/auth/me': {
      get: {
        tags: ['Authentication API'],
        summary: 'Retrieve authenticated user identity',
        description: 'Returns profile details of the currently authenticated session or Bearer token.',
        responses: {
          '200': { description: 'Current authenticated user profile' },
          '401': { description: 'Authentication required' }
        }
      }
    },
    '/login': {
      get: {
        tags: ['Authentication Web'],
        summary: 'Render login page',
        description: 'Serves the login portal matching the Mintlify Aurora design system.',
        responses: {
          '200': { description: 'Login HTML view rendered successfully' }
        }
      },
      post: {
        tags: ['Authentication Web'],
        summary: 'Submit login credentials',
        description: 'Authenticates user, issues 24h session token stored in an HttpOnly cookie, and redirects.',
        requestBody: {
          required: true,
          content: {
            'application/x-www-form-urlencoded': {
              schema: {
                type: 'object',
                required: ['email', 'password'],
                properties: {
                  email: { type: 'string', format: 'email', example: 'jane.doe@alumni.edu' },
                  password: { type: 'string', format: 'password', example: 'SecurePass123!' }
                }
              }
            }
          }
        },
        responses: {
          '302': { description: 'Redirect to target application view with Set-Cookie' },
          '400': { description: 'Missing email or password' },
          '401': { description: 'Invalid credentials' }
        }
      }
    },
    '/logout': {
      get: {
        tags: ['Authentication Web'],
        summary: 'Logout user session',
        description: 'Destroys active session, clears HttpOnly session cookie, and redirects to login.',
        responses: {
          '302': { description: 'Redirect to /login?logged_out=true with cleared cookie' }
        }
      },
      post: {
        tags: ['Authentication Web'],
        summary: 'Logout user session (form POST)',
        description: 'Destroys active session, clears cookie, and redirects.',
        responses: {
          '302': { description: 'Redirect to /login?logged_out=true' }
        }
      }
    },
    '/api/health': {
      get: {
        tags: ['System'],
        summary: 'System health check',
        description: 'Returns the current server health status, uptime, and timestamp in JSON format.',
        responses: {
          '200': {
            description: 'Server is healthy',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'string', example: 'ok' },
                    message: { type: 'string', example: 'System is healthy' },
                    timestamp: { type: 'string', example: '2026-09-30T07:23:17.000Z' },
                    uptime: { type: 'number', example: 124.56 }
                  }
                }
              }
            }
          }
        }
      }
    },
    '/api/users': {
      get: {
        tags: ['API Users'],
        summary: 'List all users (API)',
        description: 'Retrieves all registered users as JSON from in-memory storage via ApiUserController.',
        responses: {
          '200': {
            description: 'List of users',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean', example: true },
                    count: { type: 'integer', example: 2 },
                    data: {
                      type: 'array',
                      items: { $ref: '#/components/schemas/User' }
                    }
                  }
                }
              }
            }
          }
        }
      },
      post: {
        tags: ['API Users'],
        summary: 'Create a new user (API)',
        description: 'Adds a new user to in-memory storage via ApiUserController. Accepts form-urlencoded or JSON body.',
        requestBody: {
          required: true,
          content: {
            'application/x-www-form-urlencoded': {
              schema: {
                type: 'object',
                required: ['name', 'email'],
                properties: {
                  name: { type: 'string', example: 'Ece Yakali' },
                  email: { type: 'string', example: 'ece@example.com' },
                  role: { type: 'string', example: 'alumni' },
                  department: { type: 'string', example: 'Computer Engineering' }
                }
              }
            },
            'application/json': {
              schema: {
                type: 'object',
                required: ['name', 'email'],
                properties: {
                  name: { type: 'string', example: 'Ece Yakali' },
                  email: { type: 'string', example: 'ece@example.com' },
                  role: { type: 'string', example: 'alumni' },
                  department: { type: 'string', example: 'Computer Engineering' }
                }
              }
            }
          }
        },
        responses: {
          '201': {
            description: 'User created successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean', example: true },
                    message: { type: 'string', example: 'User created successfully' },
                    user: { $ref: '#/components/schemas/User' },
                    totalUsers: { type: 'integer', example: 1 }
                  }
                }
              }
            }
          },
          '400': {
            description: 'Invalid input / empty form data'
          }
        }
      }
    },
    '/api/users/{id}': {
      get: {
        tags: ['API Users'],
        summary: 'Get user by ID (API)',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            description: 'Numeric user ID',
            schema: { type: 'integer', example: 1 }
          }
        ],
        responses: {
          '200': {
            description: 'User details',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean', example: true },
                    data: { $ref: '#/components/schemas/User' }
                  }
                }
              }
            }
          },
          '404': {
            description: 'User not found'
          }
        }
      },
      put: {
        tags: ['API Users'],
        summary: 'Update user by ID (API)',
        description: 'Updates all or multiple details of an existing user via ApiUserController.',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'integer', example: 1 }
          }
        ],
        requestBody: {
          required: true,
          content: {
            'application/x-www-form-urlencoded': {
              schema: {
                type: 'object',
                properties: {
                  name: { type: 'string', example: 'Ece Yakali (Updated)' },
                  email: { type: 'string', example: 'ece.updated@example.com' },
                  department: { type: 'string', example: 'Software Engineering' },
                  role: { type: 'string', example: 'senior_alumni' }
                }
              }
            },
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  name: { type: 'string', example: 'Ece Yakali (Updated)' },
                  email: { type: 'string', example: 'ece.updated@example.com' },
                  department: { type: 'string', example: 'Software Engineering' },
                  role: { type: 'string', example: 'senior_alumni' }
                }
              }
            }
          }
        },
        responses: {
          '200': {
            description: 'User updated successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean', example: true },
                    message: { type: 'string', example: 'User updated successfully' },
                    user: { $ref: '#/components/schemas/User' }
                  }
                }
              }
            }
          },
          '404': {
            description: 'User not found'
          }
        }
      },
      patch: {
        tags: ['API Users'],
        summary: 'Partial update user by ID (API)',
        description: 'Partially updates specific fields of an existing user via ApiUserController.',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'integer', example: 1 }
          }
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  role: { type: 'string', example: 'senior_alumni' }
                }
              }
            }
          }
        },
        responses: {
          '200': {
            description: 'User updated successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean', example: true },
                    message: { type: 'string', example: 'User updated successfully' },
                    user: { $ref: '#/components/schemas/User' }
                  }
                }
              }
            }
          },
          '404': {
            description: 'User not found'
          }
        }
      },
      delete: {
        tags: ['API Users'],
        summary: 'Delete user by ID (API)',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'integer', example: 1 }
          }
        ],
        responses: {
          '200': {
            description: 'User deleted successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean', example: true },
                    message: { type: 'string', example: 'User deleted successfully' },
                    deletedUser: { $ref: '#/components/schemas/User' },
                    totalUsers: { type: 'integer', example: 0 }
                  }
                }
              }
            }
          },
          '404': {
            description: 'User not found'
          }
        }
      }
    },
    '/users': {
      get: {
        tags: ['Web Users'],
        summary: 'List all users (Web / App)',
        description: 'Retrieves all users via UserController. Supports HTML views (Accept: text/html) and JSON fallback.',
        responses: {
          '200': {
            description: 'List of users in HTML or JSON representation',
            content: {
              'text/html': {
                schema: { type: 'string', example: '<h1>Alumni Users Directory</h1><ul>...</ul>' }
              },
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean', example: true },
                    count: { type: 'integer', example: 1 },
                    data: {
                      type: 'array',
                      items: { $ref: '#/components/schemas/User' }
                    }
                  }
                }
              }
            }
          }
        }
      },
      post: {
        tags: ['Web Users'],
        summary: 'Create a new user (Web / App)',
        description: 'Handles web user creation form submission via UserController.',
        requestBody: {
          required: true,
          content: {
            'application/x-www-form-urlencoded': {
              schema: {
                type: 'object',
                required: ['name', 'email'],
                properties: {
                  name: { type: 'string', example: 'Ece Yakali' },
                  email: { type: 'string', example: 'ece@example.com' },
                  role: { type: 'string', example: 'alumni' },
                  department: { type: 'string', example: 'Computer Engineering' }
                }
              }
            },
            'application/json': {
              schema: {
                type: 'object',
                required: ['name', 'email'],
                properties: {
                  name: { type: 'string', example: 'Ece Yakali' },
                  email: { type: 'string', example: 'ece@example.com' },
                  role: { type: 'string', example: 'alumni' },
                  department: { type: 'string', example: 'Computer Engineering' }
                }
              }
            }
          }
        },
        responses: {
          '201': {
            description: 'User created successfully'
          },
          '400': {
            description: 'Form data is empty'
          }
        }
      }
    },
    '/users/{id}': {
      get: {
        tags: ['Web Users'],
        summary: 'Get user profile by ID (Web / App)',
        description: 'Retrieves user profile via UserController (HTML view or JSON).',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'integer', example: 1 }
          }
        ],
        responses: {
          '200': {
            description: 'User profile representation'
          },
          '404': {
            description: 'User not found'
          }
        }
      },
      put: {
        tags: ['Web Users'],
        summary: 'Update user by ID (Web / App)',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'integer', example: 1 }
          }
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  name: { type: 'string', example: 'Ece Yakali (Updated)' },
                  department: { type: 'string', example: 'Software Engineering' }
                }
              }
            }
          }
        },
        responses: {
          '200': {
            description: 'User updated'
          },
          '404': {
            description: 'User not found'
          }
        }
      },
      patch: {
        tags: ['Web Users'],
        summary: 'Partial update user by ID (Web / App)',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'integer', example: 1 }
          }
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  role: { type: 'string', example: 'senior_alumni' }
                }
              }
            }
          }
        },
        responses: {
          '200': {
            description: 'User updated'
          },
          '404': {
            description: 'User not found'
          }
        }
      },
      delete: {
        tags: ['Web Users'],
        summary: 'Delete user by ID (Web / App)',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'integer', example: 1 }
          }
        ],
        responses: {
          '200': {
            description: 'User deleted'
          },
          '404': {
            description: 'User not found'
          }
        }
      }
    },
    '/users/{id}/edit': {
      get: {
        tags: ['Web Users'],
        summary: 'Get Edit User form View (Web / App)',
        description: 'Renders the pre-filled HTML form to edit user details via UserController.',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'integer', example: 1 }
          }
        ],
        responses: {
          '200': {
            description: 'HTML Edit User Form'
          },
          '404': {
            description: 'User not found'
          }
        }
      }
    },
    '/users/{id}/update': {
      post: {
        tags: ['Web Users'],
        summary: 'Update user from Web form (Web / App)',
        description: 'Submits user updates from HTML edit form and renders updated View.',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'integer', example: 1 }
          }
        ],
        requestBody: {
          required: true,
          content: {
            'application/x-www-form-urlencoded': {
              schema: {
                type: 'object',
                properties: {
                  name: { type: 'string', example: 'Ece Yakali (Updated)' },
                  email: { type: 'string', example: 'ece.updated@example.com' },
                  department: { type: 'string', example: 'Software Engineering' },
                  role: { type: 'string', example: 'senior_alumni' }
                }
              }
            }
          }
        },
        responses: {
          '200': {
            description: 'User updated'
          },
          '404': {
            description: 'User not found'
          }
        }
      }
    },
    '/users/{id}/delete': {
      post: {
        tags: ['Web Users'],
        summary: 'Delete user from Web form (Web / App)',
        description: 'Deletes user via HTML form submit and renders updated directory View.',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'integer', example: 1 }
          }
        ],
        responses: {
          '200': {
            description: 'User deleted and directory view rendered'
          },
          '404': {
            description: 'User not found'
          }
        }
      }
    },
    '/api/announcements': {
      get: {
        tags: ['API Announcements'],
        summary: 'List all announcements (API)',
        description: 'Retrieves all published announcements as JSON from in-memory storage.',
        responses: {
          '200': {
            description: 'List of announcements',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean', example: true },
                    count: { type: 'integer', example: 1 },
                    data: {
                      type: 'array',
                      items: { $ref: '#/components/schemas/Announcement' }
                    }
                  }
                }
              }
            }
          }
        }
      },
      post: {
        tags: ['API Announcements'],
        summary: 'Publish new announcement (API)',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['title', 'content'],
                properties: {
                  title: { type: 'string', example: 'Annual Alumni Homecoming 2026' },
                  content: { type: 'string', example: 'Join us for campus reunion and networking events.' },
                  author: { type: 'string', example: 'Alumni Office' },
                  category: { type: 'string', example: 'Event' },
                  priority: { type: 'string', example: 'high' }
                }
              }
            }
          }
        },
        responses: {
          '201': {
            description: 'Announcement published successfully'
          },
          '400': {
            description: 'Title and content required'
          }
        }
      }
    },
    '/api/announcements/{id}': {
      get: {
        tags: ['API Announcements'],
        summary: 'Get announcement by ID (API)',
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer', example: 1 } }
        ],
        responses: {
          '200': { description: 'Announcement details' },
          '404': { description: 'Announcement not found' }
        }
      },
      put: {
        tags: ['API Announcements'],
        summary: 'Update announcement by ID (API)',
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer', example: 1 } }
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  title: { type: 'string', example: 'Updated Title' },
                  content: { type: 'string', example: 'Updated Content' },
                  priority: { type: 'string', example: 'urgent' }
                }
              }
            }
          }
        },
        responses: {
          '200': { description: 'Updated successfully' },
          '404': { description: 'Not found' }
        }
      },
      delete: {
        tags: ['API Announcements'],
        summary: 'Delete announcement by ID (API)',
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer', example: 1 } }
        ],
        responses: {
          '200': { description: 'Deleted successfully' },
          '404': { description: 'Not found' }
        }
      }
    },
    '/announcements': {
      get: {
        tags: ['Web Announcements'],
        summary: 'Announcements Board (Web / App)',
        description: 'Renders the Announcements Board HTML view with list and creation form.',
        responses: {
          '200': { description: 'Announcements Board HTML or JSON' }
        }
      },
      post: {
        tags: ['Web Announcements'],
        summary: 'Publish announcement from Web form',
        description: 'Creates new announcement from browser form submission.',
        responses: {
          '201': { description: 'Published and view rendered' },
          '400': { description: 'Missing required fields' }
        }
      }
    },
    '/announcements/{id}': {
      get: {
        tags: ['Web Announcements'],
        summary: 'Announcement Detail page (Web / App)',
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer', example: 1 } }
        ],
        responses: {
          '200': { description: 'Announcement detail card' },
          '404': { description: 'Not found' }
        }
      }
    },
    '/announcements/{id}/edit': {
      get: {
        tags: ['Web Announcements'],
        summary: 'Get Edit Announcement form View',
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer', example: 1 } }
        ],
        responses: {
          '200': { description: 'Pre-filled edit form' },
          '404': { description: 'Not found' }
        }
      }
    },
    '/announcements/{id}/update': {
      post: {
        tags: ['Web Announcements'],
        summary: 'Update announcement from Web form',
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer', example: 1 } }
        ],
        responses: {
          '200': { description: 'Updated and detail view rendered' },
          '404': { description: 'Not found' }
        }
      }
    },
    '/announcements/{id}/delete': {
      post: {
        tags: ['Web Announcements'],
        summary: 'Delete announcement from Web form',
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer', example: 1 } }
        ],
        responses: {
          '200': { description: 'Deleted and board view rendered' },
          '404': { description: 'Not found' }
        }
      }
    },
    '/hello': {
      get: {
        tags: ['Whiteboard Routes'],
        summary: 'Hello World greeting',
        responses: {
          '200': {
            description: 'Returns Hello, World!'
          }
        }
      }
    },
    '/hello/{name}': {
      get: {
        tags: ['Whiteboard Routes'],
        summary: 'Personalized greeting',
        parameters: [
          {
            name: 'name',
            in: 'path',
            required: true,
            schema: { type: 'string', example: 'emre' }
          }
        ],
        responses: {
          '200': {
            description: 'Returns Hello, {Name}!'
          }
        }
      }
    },
    '/sum/{number1}/{number2}': {
      get: {
        tags: ['Whiteboard Routes'],
        summary: 'Add two numbers',
        parameters: [
          {
            name: 'number1',
            in: 'path',
            required: true,
            schema: { type: 'number', example: 5 }
          },
          {
            name: 'number2',
            in: 'path',
            required: true,
            schema: { type: 'number', example: 10 }
          }
        ],
        responses: {
          '200': {
            description: 'Returns sum of the two numbers'
          }
        }
      }
    },
    '/about': {
      get: {
        tags: ['Whiteboard Routes'],
        summary: 'About page',
        responses: {
          '200': {
            description: 'Returns temp. about page'
          }
        }
      }
    },
    '/alumni': {
      get: {
        tags: ['Whiteboard Routes'],
        summary: 'Alumni base route status',
        responses: {
          '200': {
            description: 'Returns ok'
          }
        }
      }
    },
    '/api/job-postings': {
      get: {
        tags: ['API Job Postings'],
        summary: 'List all job postings',
        description: 'Returns all career and job opportunities with optional filtering by company or employment type.',
        parameters: [
          { name: 'company', in: 'query', schema: { type: 'string' }, description: 'Filter by company name' },
          { name: 'type', in: 'query', schema: { type: 'string' }, description: 'Filter by employment type' }
        ],
        responses: {
          '200': {
            description: 'List of job postings',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean', example: true },
                    count: { type: 'integer', example: 1 },
                    data: {
                      type: 'array',
                      items: { $ref: '#/components/schemas/JobPosting' }
                    }
                  }
                }
              }
            }
          }
        }
      },
      post: {
        tags: ['API Job Postings'],
        summary: 'Create a new job posting',
        description: 'Creates a new career opportunity record in the database.',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['title', 'company'],
                properties: {
                  title: { type: 'string', maxLength: 120, example: 'Software Engineer (Backend)' },
                  company: { type: 'string', example: 'TechCorp Solutions' },
                  city: { type: 'string', example: 'Istanbul' },
                  location: { type: 'string', example: 'Istanbul / Remote' },
                  type: { type: 'string', example: 'full-time' },
                  description: { type: 'string', example: 'Building robust microservices' },
                  requirements: { type: 'string', example: 'Node.js, PostgreSQL' },
                  salary: { type: 'string', example: '$80,000 - $100,000' },
                  contactEmail: { type: 'string', example: 'careers@techcorp.com' },
                  postedBy: { type: 'integer', example: 1 }
                }
              }
            }
          }
        },
        responses: {
          '201': {
            description: 'Job posting created successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean', example: true },
                    message: { type: 'string', example: 'Job posting created successfully' },
                    jobPosting: { $ref: '#/components/schemas/JobPosting' },
                    totalJobPostings: { type: 'integer', example: 1 }
                  }
                }
              }
            }
          },
          '400': {
            description: 'Bad request - missing required fields'
          }
        }
      }
    },
    '/api/job-postings/{id}': {
      get: {
        tags: ['API Job Postings'],
        summary: 'Get job posting by ID',
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer' } }
        ],
        responses: {
          '200': {
            description: 'Job posting details',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean', example: true },
                    data: { $ref: '#/components/schemas/JobPosting' }
                  }
                }
              }
            }
          },
          '404': { description: 'Job posting not found' }
        }
      },
      put: {
        tags: ['API Job Postings'],
        summary: 'Update job posting details',
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer' } }
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/JobPosting' }
            }
          }
        },
        responses: {
          '200': { description: 'Job posting updated successfully' },
          '404': { description: 'Job posting not found' }
        }
      },
      delete: {
        tags: ['API Job Postings'],
        summary: 'Delete job posting by ID',
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer' } }
        ],
        responses: {
          '200': { description: 'Job posting deleted successfully' },
          '404': { description: 'Job posting not found' }
        }
      }
    },
    '/job-postings': {
      get: {
        tags: ['Web Job Postings'],
        summary: 'Render Career Opportunities board',
        responses: {
          '200': { description: 'HTML rendered career board' }
        }
      },
      post: {
        tags: ['Web Job Postings'],
        summary: 'Submit new job posting form',
        responses: {
          '201': { description: 'Job posting created' },
          '400': { description: 'Validation error' }
        }
      }
    },
    '/job-postings/{id}': {
      get: {
        tags: ['Web Job Postings'],
        summary: 'Render single job posting detail card',
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer' } }
        ],
        responses: {
          '200': { description: 'HTML rendered detail view' },
          '404': { description: 'Job posting not found' }
        }
      }
    },
    '/api/applications': {
      get: {
        tags: ['API Applications'],
        summary: 'List all job applications (API)',
        description: 'Retrieves all job applications as JSON. Supports optional ?userId= and ?jobPostingId= query filters.',
        parameters: [
          { name: 'userId', in: 'query', required: false, schema: { type: 'integer' }, description: 'Filter by applicant user ID' },
          { name: 'jobPostingId', in: 'query', required: false, schema: { type: 'integer' }, description: 'Filter by job posting ID' }
        ],
        responses: {
          '200': {
            description: 'List of applications',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean', example: true },
                    count: { type: 'integer', example: 1 },
                    data: {
                      type: 'array',
                      items: { $ref: '#/components/schemas/Application' }
                    }
                  }
                }
              }
            }
          }
        }
      },
      post: {
        tags: ['API Applications'],
        summary: 'Submit new job application (API)',
        description: 'Submits a new application linking an applicant (userId) to a jobPosting (jobPostingId). Enforces composite uniqueness.',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['userId', 'jobPostingId'],
                properties: {
                  userId: { type: 'integer', example: 1 },
                  jobPostingId: { type: 'integer', example: 2 },
                  status: { type: 'string', example: 'pending', enum: ['pending', 'reviewing', 'accepted', 'rejected', 'withdrawn'] },
                  resumeUrl: { type: 'string', example: 'https://cdn.example.com/resumes/cv.pdf' },
                  coverNote: { type: 'string', example: 'Excited about backend microservices role.' }
                }
              }
            }
          }
        },
        responses: {
          '201': { description: 'Application submitted successfully' },
          '400': { description: 'Missing required fields or invalid status' },
          '409': { description: 'Conflict: user has already applied for this job' }
        }
      }
    },
    '/api/applications/{id}': {
      get: {
        tags: ['API Applications'],
        summary: 'Get application by ID',
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer' } }
        ],
        responses: {
          '200': {
            description: 'Application details',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean', example: true },
                    data: { $ref: '#/components/schemas/Application' }
                  }
                }
              }
            }
          },
          '404': { description: 'Application not found' }
        }
      },
      put: {
        tags: ['API Applications'],
        summary: 'Update application by ID',
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer' } }
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  status: { type: 'string', enum: ['pending', 'reviewing', 'accepted', 'rejected', 'withdrawn'] },
                  resumeUrl: { type: 'string' },
                  coverNote: { type: 'string' }
                }
              }
            }
          }
        },
        responses: {
          '200': { description: 'Application updated successfully' },
          '400': { description: 'Invalid data' },
          '404': { description: 'Application not found' }
        }
      },
      delete: {
        tags: ['API Applications'],
        summary: 'Delete application by ID',
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer' } }
        ],
        responses: {
          '200': { description: 'Application deleted successfully' },
          '404': { description: 'Application not found' }
        }
      }
    },
    '/applications': {
      get: {
        tags: ['Web Applications'],
        summary: 'Render Job Applications management board',
        responses: {
          '200': { description: 'HTML rendered applications board' }
        }
      },
      post: {
        tags: ['Web Applications'],
        summary: 'Submit new job application form',
        responses: {
          '201': { description: 'Application created' },
          '400': { description: 'Validation error' },
          '409': { description: 'Duplicate application conflict' }
        }
      }
    },
    '/applications/{id}': {
      get: {
        tags: ['Web Applications'],
        summary: 'Render single application detail card',
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer' } }
        ],
        responses: {
          '200': { description: 'HTML rendered detail view' },
          '404': { description: 'Application not found' }
        }
      }
    }
  },
  components: {
    schemas: {
      User: {
        type: 'object',
        properties: {
          id: { type: 'integer', example: 1 },
          name: { type: 'string', example: 'Ece Yakali' },
          email: { type: 'string', example: 'ece@example.com' },
          role: { type: 'string', example: 'alumni' },
          department: { type: 'string', example: 'Computer Engineering' },
          createdAt: { type: 'string', example: '2026-09-30T08:11:30.322Z' },
          updatedAt: { type: 'string', example: '2026-09-30T08:11:58.287Z' }
        }
      },
      Announcement: {
        type: 'object',
        properties: {
          id: { type: 'integer', example: 1 },
          title: { type: 'string', example: 'Annual Alumni Homecoming 2026' },
          content: { type: 'string', example: 'Join us for campus reunion and networking events.' },
          author: { type: 'string', example: 'Alumni Office' },
          category: { type: 'string', example: 'Event' },
          priority: { type: 'string', example: 'high' },
          createdAt: { type: 'string', example: '2026-10-07T10:00:00.000Z' },
          updatedAt: { type: 'string', example: '2026-10-07T11:00:00.000Z' }
        }
      },
      JobPosting: {
        type: 'object',
        required: ['title', 'company'],
        properties: {
          id: { type: 'integer', example: 1 },
          title: { type: 'string', maxLength: 120, example: 'Software Engineer (Backend)' },
          company: { type: 'string', example: 'TechCorp Solutions' },
          city: { type: 'string', example: 'Istanbul' },
          location: { type: 'string', example: 'Remote' },
          type: { type: 'string', example: 'full-time' },
          description: { type: 'string', example: 'Designing and developing robust microservices' },
          requirements: { type: 'string', example: 'Proficiency in Node.js, Express, PostgreSQL' },
          salary: { type: 'string', example: '$75,000 - $95,000' },
          contactEmail: { type: 'string', example: 'careers@techcorp.com' },
          postedBy: { type: 'integer', example: 1 },
          createdAt: { type: 'string', example: '2026-10-21T20:00:00.000Z' },
          updatedAt: { type: 'string', example: null }
        }
      },
      Application: {
        type: 'object',
        properties: {
          id: { type: 'integer', example: 1 },
          userId: { type: 'integer', example: 1 },
          jobPostingId: { type: 'integer', example: 2 },
          status: { type: 'string', example: 'pending', enum: ['pending', 'reviewing', 'accepted', 'rejected', 'withdrawn'] },
          resumeUrl: { type: 'string', example: 'https://cdn.example.com/resumes/john_doe_cv.pdf' },
          coverNote: { type: 'string', example: 'Strong background in Node.js and PostgreSQL.' },
          createdAt: { type: 'string', example: '2026-10-21T21:00:00.000Z' },
          updatedAt: { type: 'string', example: null }
        }
      }
    }
  }
};

module.exports = swaggerDocument;
