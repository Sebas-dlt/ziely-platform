/**
 * Commitlint Configuration
 * 
 * Validates commit messages against Conventional Commits specification.
 * This ensures all commits follow a consistent format before they are created.
 * 
 * @see https://commitlint.js.org/
 * @see https://www.conventionalcommits.org/
 */

export default {
  // Extend from conventional commits preset
  extends: ['@commitlint/config-conventional'],
  
  // Custom rules
  rules: {
    // Type enum - allowed commit types
    'type-enum': [
      2,
      'always',
      [
        'feat',     // New feature
        'fix',      // Bug fix
        'docs',     // Documentation only
        'style',    // Code style changes (formatting, missing semicolons, etc)
        'refactor', // Code refactoring (neither fixes a bug nor adds a feature)
        'perf',     // Performance improvements
        'test',     // Adding or updating tests
        'build',    // Build system or external dependencies
        'ci',       // CI/CD configuration
        'chore',    // Other changes that don't modify src or test files
        'revert',   // Revert a previous commit
      ],
    ],
    
    // Subject case - allow any case
    'subject-case': [0],
    
    // Body max line length
    'body-max-line-length': [2, 'always', 100],
    
    // Footer max line length
    'footer-max-line-length': [2, 'always', 100],
    
    // Header max length
    'header-max-length': [2, 'always', 100],
    
    // Subject minimum length
    'subject-min-length': [2, 'always', 3],
    
    // Subject max length
    'subject-max-length': [2, 'always', 100],
    
    // Subject must not be empty
    'subject-empty': [2, 'never'],
    
    // Type must not be empty
    'type-empty': [2, 'never'],
    
    // Scope case - kebab-case
    'scope-case': [2, 'always', 'kebab-case'],
  },
  
  // Plugins
  plugins: [],
  
  // Ignore patterns
  ignores: [
    // Ignore merge commits
    (commit) => commit.includes('Merge'),
    // Ignore revert commits (they have their own format)
    (commit) => commit.startsWith('Revert'),
  ],
  
  // Default ignore patterns are enabled
  defaultIgnores: true,
  
  // Help URL shown in error messages
  helpUrl: 'https://github.com/Sebas-dlt/ziely-platform/blob/master/CONTRIBUTING.md',
};
