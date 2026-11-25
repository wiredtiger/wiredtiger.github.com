var arch_toc_disaggregated_storage =
[
    [ "Disaggregated Storage Roles and Role Changes", "arch-disagg-roles.html", [
      [ "Leader and follower", "arch-disagg-roles.html#disagg-roles-steady-state", null ],
      [ "Role changes", "arch-disagg-roles.html#disagg-roles-coordination", null ],
      [ "Effects across WiredTiger", "arch-disagg-roles.html#disagg-roles-effects", null ],
      [ "Step-up", "arch-disagg-roles.html#disagg-roles-step-up", null ],
      [ "Step-down", "arch-disagg-roles.html#disagg-roles-step-down", [
        [ "Blocking step-down", "arch-disagg-roles.html#disagg-step-down-blocking", null ],
        [ "Asynchronous step-down", "arch-disagg-roles.html#disagg-step-down-async", null ],
        [ "Write routing", "arch-disagg-roles.html#disagg-step-down-routing", null ],
        [ "Why straddling writers are rolled back", "arch-disagg-roles.html#disagg-step-down-transactions", null ],
        [ "Reads during step-down", "arch-disagg-roles.html#disagg-step-down-reads", null ],
        [ "Schema changes during step-down", "arch-disagg-roles.html#disagg-step-down-schema", null ]
      ] ]
    ] ],
    [ "Page Deltas", "arch-page-delta.html", [
      [ "Goals and high-level model", "arch-page-delta.html#pd_goals", null ],
      [ "Configuration", "arch-page-delta.html#pd_config", null ],
      [ "Generating deltas (reconciliation)", "arch-page-delta.html#pd_generation", [
        [ "Leaf page deltas", "arch-page-delta.html#pd_leaf", null ],
        [ "Internal page deltas", "arch-page-delta.html#pd_internal", null ]
      ] ],
      [ "Key files", "arch-page-delta.html#pd_key_files", null ],
      [ "On-disk layout and chain tracking", "arch-page-delta.html#pd_on_disk", null ],
      [ "Reconstruction on read", "arch-page-delta.html#pd_reconstruction", null ],
      [ "Tuning", "arch-page-delta.html#pd_tuning", null ]
    ] ],
    [ "Cross-Checkpoint Caching", "arch-disagg-cross-checkpoint-caching.html", [
      [ "Key files", "arch-disagg-cross-checkpoint-caching.html#ccc_key_files", null ],
      [ "Lifecycle of the cache", "arch-disagg-cross-checkpoint-caching.html#ccc_lifecycle", null ],
      [ "Cache Operation Implementations", "arch-disagg-cross-checkpoint-caching.html#ccc_ops", null ],
      [ "Data structures", "arch-disagg-cross-checkpoint-caching.html#ccc_data_structures", null ],
      [ "State machine", "arch-disagg-cross-checkpoint-caching.html#ccc_states", null ]
    ] ],
    [ "Layered Tables", "arch-disagg-layered.html", [
      [ "Shared vs local tables", "arch-disagg-layered.html#shared-tables", null ],
      [ "High-level architecture", "arch-disagg-layered.html#layered-arch", null ],
      [ "API restrictions", "arch-disagg-layered.html#layered-api-restrictions", null ],
      [ "Implementation aspects", "arch-disagg-layered.html#layered-implementation", [
        [ "Layered tables metadata representation and related files", "arch-disagg-layered.html#layered-metadata", null ]
      ] ]
    ] ],
    [ "Layered Cursor", "arch-disagg-layered-cursor.html", [
      [ "Implementation aspects", "arch-disagg-layered-cursor.html#layered-cursor-implementation", [
        [ "Underlying cursors", "arch-disagg-layered-cursor.html#layered-cursor-underlying", null ],
        [ "Keeping a position", "arch-disagg-layered-cursor.html#layered-cursor-positioning", null ],
        [ "Iteration over prepared updates", "arch-disagg-layered-cursor.html#layered-cursor-prepare", null ]
      ] ]
    ] ],
    [ "Key Provider", "arch-disagg-key-provider.html", [
      [ "Header information", "arch-disagg-key-provider.html#key-provider-header", null ],
      [ "API expectations", "arch-disagg-key-provider.html#key-provider-api", null ]
    ] ]
];