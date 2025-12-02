export const querySchema = {
    load: `#graphql
      query LoadAnnouncements($namespace: String!, $first: Int!) {
        shop {
          metafields(namespace: $namespace, first: $first) {
            nodes {
             id
              key
              namespace
              type
              value
            }
          }
        }
      }
    `
}