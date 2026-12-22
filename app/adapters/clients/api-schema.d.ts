// Gerado por `npm run api:types` a partir do OpenAPI da API. Nao edite.

export interface paths {
    "/api/health": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Estado da API e do banco de dados */
        get: operations["get_health_api_health_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/sync-status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Ultima sincronizacao com o supervisorio */
        get: operations["get_sync_status_api_sync_status_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/options": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Opcoes dos filtros, lidas dos dados */
        get: operations["get_options_api_options_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/consumption/summary": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Totais do periodo e do periodo anterior */
        get: operations["get_summary_api_consumption_summary_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/consumption/series": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Moldes, bateladas e areia por dia, semana, mes ou ano */
        get: operations["get_series_api_consumption_series_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/dosing/summary": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Dosagem por componente no periodo e no periodo anterior */
        get: operations["get_summary_api_dosing_summary_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/dosing/series": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Desvio de um componente ao longo do tempo, por misturador */
        get: operations["get_series_api_dosing_series_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/batches": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Bateladas do periodo, da mais recente para a mais antiga */
        get: operations["list_batches_api_batches_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        /** BatchResponse */
        BatchResponse: {
            /** Source Id */
            source_id: number | null;
            /** Mixer */
            mixer: string;
            /** Machine */
            machine: string | null;
            /** Recipe */
            recipe: string | null;
            /** Started At */
            started_at: string | null;
            /** Finished At */
            finished_at: string | null;
            /** Sand Actual */
            sand_actual: number | null;
            /** Sand Target */
            sand_target: number | null;
            /** Bentonite Actual */
            bentonite_actual: number | null;
            /** Bentonite Target */
            bentonite_target: number | null;
            /** Imported Bentonite Actual */
            imported_bentonite_actual: number | null;
            /** Imported Bentonite Target */
            imported_bentonite_target: number | null;
            /** Coal Actual */
            coal_actual: number | null;
            /** Coal Target */
            coal_target: number | null;
            /** Dextrin Actual */
            dextrin_actual: number | null;
            /** Dextrin Target */
            dextrin_target: number | null;
            /** Water Actual */
            water_actual: number | null;
            /** Water Target */
            water_target: number | null;
        };
        /** BatchesPageResponse */
        BatchesPageResponse: {
            /** Items */
            items: components["schemas"]["BatchResponse"][];
            /** Total */
            total: number;
            /** Page */
            page: number;
            /** Page Size */
            page_size: number;
        };
        /** ComponentDosingResponse */
        ComponentDosingResponse: {
            /** Component */
            component: string;
            /** Name */
            name: string;
            /** Unit */
            unit: string;
            /** Total */
            total: number;
            /** Batches */
            batches: number;
            /** Ignored Readings */
            ignored_readings: number;
            /** Compared Batches */
            compared_batches: number;
            /** Average Target */
            average_target: number | null;
            /** Average Actual */
            average_actual: number | null;
            /** Deviation Pct */
            deviation_pct: number | null;
            /** Low Deviation Pct */
            low_deviation_pct: number | null;
            /** High Deviation Pct */
            high_deviation_pct: number | null;
            /** Excess */
            excess: number | null;
        };
        /** ConsumptionPointResponse */
        ConsumptionPointResponse: {
            /**
             * Bucket
             * Format: date
             */
            bucket: string;
            /** Machine */
            machine: string;
            /** Molds */
            molds: number;
            /** Batches */
            batches: number;
            /** Sand Kg */
            sand_kg: number;
        };
        /** ConsumptionSeriesResponse */
        ConsumptionSeriesResponse: {
            /**
             * Granularity
             * @enum {string}
             */
            granularity: "day" | "week" | "month" | "year";
            /** Points */
            points: components["schemas"]["ConsumptionPointResponse"][];
        };
        /** ConsumptionSummaryResponse */
        ConsumptionSummaryResponse: {
            current: components["schemas"]["PeriodTotalsResponse"];
            previous: components["schemas"]["PeriodTotalsResponse"];
            /** Comparable */
            comparable: boolean;
        };
        /** DosingPointResponse */
        DosingPointResponse: {
            /**
             * Bucket
             * Format: date
             */
            bucket: string;
            /** Mixer */
            mixer: string;
            /** Compared Batches */
            compared_batches: number;
            /** Deviation Pct */
            deviation_pct: number | null;
        };
        /** DosingSeriesResponse */
        DosingSeriesResponse: {
            /**
             * Granularity
             * @enum {string}
             */
            granularity: "day" | "week" | "month" | "year";
            /** Points */
            points: components["schemas"]["DosingPointResponse"][];
        };
        /** DosingSummaryResponse */
        DosingSummaryResponse: {
            period: components["schemas"]["PeriodResponse"];
            previous_period: components["schemas"]["PeriodResponse"];
            /** Current */
            current: components["schemas"]["ComponentDosingResponse"][];
            /** Previous */
            previous: components["schemas"]["ComponentDosingResponse"][];
        };
        /** HTTPValidationError */
        HTTPValidationError: {
            /** Detail */
            detail?: components["schemas"]["ValidationError"][];
        };
        /** HealthResponse */
        HealthResponse: {
            /**
             * Api
             * @constant
             */
            api: "up";
            /**
             * Database
             * @enum {string}
             */
            database: "up" | "down";
        };
        /** MachineResponse */
        MachineResponse: {
            /** Name */
            name: string;
            /** Active */
            active: boolean;
        };
        /** MachineTotalsResponse */
        MachineTotalsResponse: {
            /** Machine */
            machine: string;
            /** Molds */
            molds: number;
            /** Batches */
            batches: number;
            /** Sand Kg */
            sand_kg: number;
        };
        /** OptionsResponse */
        OptionsResponse: {
            /** First Date */
            first_date: string | null;
            /** Last Date */
            last_date: string | null;
            /** Machines */
            machines: components["schemas"]["MachineResponse"][];
            /** Mixers */
            mixers: string[];
        };
        /** PeriodResponse */
        PeriodResponse: {
            /**
             * Start
             * Format: date
             */
            start: string;
            /**
             * End
             * Format: date
             */
            end: string;
        };
        /** PeriodTotalsResponse */
        PeriodTotalsResponse: {
            period: components["schemas"]["PeriodResponse"];
            /** Active Days */
            active_days: number;
            /** Machines */
            machines: components["schemas"]["MachineTotalsResponse"][];
        };
        /** SyncStatusResponse */
        SyncStatusResponse: {
            /**
             * State
             * @enum {string}
             */
            state: "ok" | "delayed" | "unknown";
            /** Last Success At */
            last_success_at: string | null;
            /** Tables */
            tables: components["schemas"]["SyncTableResponse"][];
        };
        /** SyncTableResponse */
        SyncTableResponse: {
            /** Table */
            table: string;
            /** Last Success At */
            last_success_at: string | null;
            /** Minutes Since Success */
            minutes_since_success: number | null;
            /** Has Error */
            has_error: boolean;
        };
        /** ValidationError */
        ValidationError: {
            /** Location */
            loc: (string | number)[];
            /** Message */
            msg: string;
            /** Error Type */
            type: string;
            /** Input */
            input?: unknown;
            /** Context */
            ctx?: Record<string, never>;
        };
    };
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    get_health_api_health_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HealthResponse"];
                };
            };
        };
    };
    get_sync_status_api_sync_status_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SyncStatusResponse"];
                };
            };
        };
    };
    get_options_api_options_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OptionsResponse"];
                };
            };
        };
    };
    get_summary_api_consumption_summary_get: {
        parameters: {
            query: {
                /** @description Primeiro dia, inclusivo (AAAA-MM-DD) */
                start: string;
                /** @description Ultimo dia, inclusivo (AAAA-MM-DD) */
                end: string;
                /** @description Moldadora (repetivel); sem ela, as ativas */
                machine?: string[] | null;
                /** @description Misturador (repetivel); sem ele, todos */
                mixer?: string[] | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ConsumptionSummaryResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_series_api_consumption_series_get: {
        parameters: {
            query: {
                /** @description Sem ela, depende do tamanho do periodo */
                granularity?: ("day" | "week" | "month" | "year") | null;
                /** @description Primeiro dia, inclusivo (AAAA-MM-DD) */
                start: string;
                /** @description Ultimo dia, inclusivo (AAAA-MM-DD) */
                end: string;
                /** @description Moldadora (repetivel); sem ela, as ativas */
                machine?: string[] | null;
                /** @description Misturador (repetivel); sem ele, todos */
                mixer?: string[] | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ConsumptionSeriesResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_summary_api_dosing_summary_get: {
        parameters: {
            query: {
                /** @description Primeiro dia, inclusivo (AAAA-MM-DD) */
                start: string;
                /** @description Ultimo dia, inclusivo (AAAA-MM-DD) */
                end: string;
                /** @description Moldadora (repetivel); sem ela, as ativas */
                machine?: string[] | null;
                /** @description Misturador (repetivel); sem ele, todos */
                mixer?: string[] | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DosingSummaryResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_series_api_dosing_series_get: {
        parameters: {
            query: {
                /** @description Codigo do componente */
                component?: string;
                /** @description Sem ela, depende do tamanho do periodo */
                granularity?: ("day" | "week" | "month" | "year") | null;
                /** @description Primeiro dia, inclusivo (AAAA-MM-DD) */
                start: string;
                /** @description Ultimo dia, inclusivo (AAAA-MM-DD) */
                end: string;
                /** @description Moldadora (repetivel); sem ela, as ativas */
                machine?: string[] | null;
                /** @description Misturador (repetivel); sem ele, todos */
                mixer?: string[] | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DosingSeriesResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_batches_api_batches_get: {
        parameters: {
            query: {
                page?: number;
                page_size?: number;
                /** @description Primeiro dia, inclusivo (AAAA-MM-DD) */
                start: string;
                /** @description Ultimo dia, inclusivo (AAAA-MM-DD) */
                end: string;
                /** @description Moldadora (repetivel); sem ela, as ativas */
                machine?: string[] | null;
                /** @description Misturador (repetivel); sem ele, todos */
                mixer?: string[] | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BatchesPageResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
}
